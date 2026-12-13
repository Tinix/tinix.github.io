---
layout: post
title: "Race conditions with Ecto and PostgreSQL"
title_es: "Condiciones de carrera con Ecto y PostgreSQL"
date: '2025-02-15 12:00:00 -0300'
categories: elixir
tags: [elixir, ecto, postgresql, transactions, concurrency]
image: /images/ecto-postgresql-logo.png
bilingual: true
retro: true
comments: true
---

<div data-i18n="en" markdown="1">

The BEAM isolates processes. It does not protect the row they share. An account with 100 and two simultaneous withdrawals of 80:

{% raw %}
```elixir
defmodule Repo do
  use Ecto.Repo, otp_app: :demo, adapter: Ecto.Adapters.Postgres
end

defmodule Account do
  use Ecto.Schema

  schema "accounts" do
    field :balance, :integer
  end
end

defmodule Bank do
  import Ecto.Query

  # BROKEN: read, decide in Elixir, write. Two processes read the same balance
  def withdraw_unsafe(id, amount) do
    account = Repo.get!(Account, id)
    Process.sleep(50)

    if account.balance >= amount do
      account |> Ecto.Changeset.change(balance: account.balance - amount) |> Repo.update!()
      :ok
    else
      :insufficient
    end
  end

  # FIX 1: the database decides, in a single atomic statement
  def withdraw_atomic(id, amount) do
    query = from a in Account, where: a.id == ^id and a.balance >= ^amount

    case Repo.update_all(query, inc: [balance: -amount]) do
      {1, _} -> :ok
      {0, _} -> :insufficient
    end
  end

  # FIX 2: lock the row when the decision needs logic in Elixir
  def withdraw_locked(id, amount) do
    Ecto.Multi.new()
    |> Ecto.Multi.run(:account, fn repo, _ ->
      {:ok, repo.one!(from a in Account, where: a.id == ^id, lock: "FOR UPDATE")}
    end)
    |> Ecto.Multi.run(:debit, fn repo, %{account: account} ->
      if account.balance >= amount do
        repo.update(Ecto.Changeset.change(account, balance: account.balance - amount))
      else
        {:error, :insufficient}
      end
    end)
    |> Repo.transaction()
    |> case do
      {:ok, _} -> :ok
      {:error, :debit, :insufficient, _} -> :insufficient
    end
  end
end

Logger.configure(level: :warning)
config = [database: "demo", username: "postgres", password: "postgres", hostname: "localhost", pool_size: 5]
_ = Ecto.Adapters.Postgres.storage_up(config)
{:ok, _} = Repo.start_link(config)
Repo.query!("DROP TABLE IF EXISTS accounts")
Repo.query!("CREATE TABLE accounts (id serial PRIMARY KEY, balance integer NOT NULL CHECK (balance >= 0))")

for {name, fun} <- [unsafe: &Bank.withdraw_unsafe/2, atomic: &Bank.withdraw_atomic/2, locked: &Bank.withdraw_locked/2] do
  %{id: id} = Repo.insert!(struct(Account, balance: 100))

  results =
    1..2
    |> Enum.map(fn _ -> Task.async(fn -> fun.(id, 80) end) end)
    |> Task.await_many()

  IO.inspect({name, Enum.sort(results), Repo.get!(Account, id).balance})
end
```
{% endraw %}

Output:

```text
{:unsafe, [:ok, :ok], 20}
{:atomic, [:insufficient, :ok], 20}
{:locked, [:insufficient, :ok], 20}
```

Look at the first line: **both** withdrawals said `:ok`. 160 left an account that had 100, and the balance shows 20. It is a lost update, and the `CHECK` constraint cannot see it.

- A single `update_all` with the condition in the `WHERE` is the simplest fix.
- `FOR UPDATE` inside a transaction is for decisions that need logic in Elixir. Keep the transaction short and never call an external API inside it.
- `Ecto.Multi` names each step, so you know which one failed.

</div>
<div data-i18n="es" markdown="1">

La BEAM aísla procesos. No protege la fila que comparten. Una cuenta con 100 y dos retiros simultáneos de 80:

{% raw %}
```elixir
defmodule Repo do
  use Ecto.Repo, otp_app: :demo, adapter: Ecto.Adapters.Postgres
end

defmodule Account do
  use Ecto.Schema

  schema "accounts" do
    field :balance, :integer
  end
end

defmodule Bank do
  import Ecto.Query

  # BROKEN: read, decide in Elixir, write. Two processes read the same balance
  def withdraw_unsafe(id, amount) do
    account = Repo.get!(Account, id)
    Process.sleep(50)

    if account.balance >= amount do
      account |> Ecto.Changeset.change(balance: account.balance - amount) |> Repo.update!()
      :ok
    else
      :insufficient
    end
  end

  # FIX 1: the database decides, in a single atomic statement
  def withdraw_atomic(id, amount) do
    query = from a in Account, where: a.id == ^id and a.balance >= ^amount

    case Repo.update_all(query, inc: [balance: -amount]) do
      {1, _} -> :ok
      {0, _} -> :insufficient
    end
  end

  # FIX 2: lock the row when the decision needs logic in Elixir
  def withdraw_locked(id, amount) do
    Ecto.Multi.new()
    |> Ecto.Multi.run(:account, fn repo, _ ->
      {:ok, repo.one!(from a in Account, where: a.id == ^id, lock: "FOR UPDATE")}
    end)
    |> Ecto.Multi.run(:debit, fn repo, %{account: account} ->
      if account.balance >= amount do
        repo.update(Ecto.Changeset.change(account, balance: account.balance - amount))
      else
        {:error, :insufficient}
      end
    end)
    |> Repo.transaction()
    |> case do
      {:ok, _} -> :ok
      {:error, :debit, :insufficient, _} -> :insufficient
    end
  end
end

Logger.configure(level: :warning)
config = [database: "demo", username: "postgres", password: "postgres", hostname: "localhost", pool_size: 5]
_ = Ecto.Adapters.Postgres.storage_up(config)
{:ok, _} = Repo.start_link(config)
Repo.query!("DROP TABLE IF EXISTS accounts")
Repo.query!("CREATE TABLE accounts (id serial PRIMARY KEY, balance integer NOT NULL CHECK (balance >= 0))")

for {name, fun} <- [unsafe: &Bank.withdraw_unsafe/2, atomic: &Bank.withdraw_atomic/2, locked: &Bank.withdraw_locked/2] do
  %{id: id} = Repo.insert!(struct(Account, balance: 100))

  results =
    1..2
    |> Enum.map(fn _ -> Task.async(fn -> fun.(id, 80) end) end)
    |> Task.await_many()

  IO.inspect({name, Enum.sort(results), Repo.get!(Account, id).balance})
end
```
{% endraw %}

Salida:

```text
{:unsafe, [:ok, :ok], 20}
{:atomic, [:insufficient, :ok], 20}
{:locked, [:insufficient, :ok], 20}
```

Mirá la primera línea: **los dos** retiros respondieron `:ok`. Salieron 160 de una cuenta que tenía 100, y el saldo muestra 20. Es una actualización perdida, y el `CHECK` no la puede ver.

- Un solo `update_all` con la condición en el `WHERE` es la solución más simple.
- `FOR UPDATE` dentro de una transacción es para decisiones que necesitan lógica en Elixir. Mantené la transacción corta y nunca llames a una API externa adentro.
- `Ecto.Multi` le pone nombre a cada paso, así sabés cuál falló.

</div>
