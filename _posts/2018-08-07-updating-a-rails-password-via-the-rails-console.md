---
tags: [ruby, rails]
title: Updating a rails password via the rails console
layout: post
date: '2018-08-07 16:47:20'
categories: ruby
comments: true
---

I forgot one of my test passwords and realized I didn’t have a quick way to redo the password. There is a simple handful of commands fix this:


{% highlight ruby  %}

irb(main):001:0> u = User.find_by_id(1)
  User Load (3.5ms)  SELECT "users".* FROM "users" WHERE "users"."id" = 1 LIMIT 1
=> #<User id: 1, name: "John Doe", email: "john@example.com", created_at: "2014-04-18 17:46:48", updated_at: "2014-04-25 23:21:10", password_digest: "[password-hash]", remember_token: "[token]">
irb(main):002:0> u
=> #<User id: 1, name: "John Doe", email: "john@example.com", created_at: "2014-04-18 17:46:48", updated_at: "2014-04-25 23:21:10", password_digest: "[password-hash]", remember_token: "[token]">
irb(main):003:0> u.password = "new_example_password"
=> "new_example_password"
irb(main):004:0> u.password_confirmation = "new_example_password"
=> "new_example_password"
irb(main):005:0> u.save
   (2.0ms)  BEGIN
  User Exists (12.2ms)  SELECT 1 AS one FROM "users" WHERE (LOWER("users"."email") = LOWER('john@example.com') AND "users"."id" != 1) LIMIT 1
   (15.8ms)  UPDATE "users" SET "password_digest" = '[password-hash]', "remember_token" = '[token]', "updated_at" = '2014-04-25 23:24:39.329502' WHERE "users"."id" = 1
   (4.6ms)  COMMIT
=> true
irb(main):006:0>

{% endhighlight %}


As you can see, you need to create an object via a `find_by_<attribute>`, in my case id and write it to u. After that I change the password key to new_example_password along with the password_confirmation. I then write it to the database via u.save.
*Based on a post by [JJ Asghar](https://jjasghar.github.io/blog/2014/05/02/updating-a-rails-password-via-the-rails-console/).*
