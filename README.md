# whatver

[![npm version](https://badge.fury.io/js/%40mstssk%2Fwhatver.svg)](https://badge.fury.io/js/%40mstssk%2Fwhatver)

What is the version of this command?

## Usage

```sh
$ npm i -g @mstssk/whatver
$ whatver git
git version 2.21.0
$ wv git # shorthand
git version 2.21.0
```

OR

```sh
$ npx @mstssk/whatver git
npx: installed 1 in 1.336s
git version 2.19.1
```

## Motivation

There are many commands, and have options to show versions each other.
However these options are not same and have many variations.
We don't want to take care about "what a option is to show version for this command?"

## Version args repository

The installed CLI includes a snapshot of the version arguments from
[whatver-repo](https://github.com/mstssk/whatver-repo). Known commands work
offline, even on the first run. Only the argument is cached. The CLI still
runs the command each time, so it reports the version currently installed.
Commands missing from the snapshot use the online repository as before.

### Refreshing the snapshot before a release

From this repository, with a clean checkout of `whatver-repo` alongside it,
run the following commands and review the changes to `src/version-args.ts`.

```sh
node scripts/update-cache.mjs ../whatver-repo/data "$(git -C ../whatver-repo rev-parse HEAD)"
npm test
```

The generated table records the source commit and uses the same [MIT license](LICENSE)
as this project. Updated arguments reach users when they install the new release.
