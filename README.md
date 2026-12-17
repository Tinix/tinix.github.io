# tinix.github.io

Personal site and blog, built with Jekyll.

## Local setup (Debian)

Versions match [GitHub Pages](https://pages.github.com/versions/): Ruby 3.3.4,
Jekyll 3.10.0, github-pages 232.

System packages needed to compile Ruby:

    sudo apt install build-essential autoconf libssl-dev libyaml-dev zlib1g-dev \
      libreadline-dev libffi-dev libgmp-dev libncurses-dev libgdbm-dev libdb-dev uuid-dev

Ruby (with [asdf](https://asdf-vm.com/)) and gems, from the repository root:

    asdf plugin add ruby        # only if the plugin is not installed yet
    asdf install ruby 3.3.4
    bundle install

Serve the site at <http://localhost:4000>:

    bundle exec jekyll serve

## Writing

New posts go in `_posts/YEAR-MONTH-DAY-title.md`.

While the server is running, <http://localhost:4000/admin> offers a visual editor
(local only). It writes files to disk; publishing still needs a commit and push.
