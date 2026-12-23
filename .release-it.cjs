'use strict'

module.exports = {
  $schema: 'https://unpkg.com/release-it/schema/release-it.json',
  git: {
    commitMessage: 'chore: release v${version}',
    tagName: 'v${version}',
  },
  npm: {
    publish: false,
  },
  github: {
    release: true,
  },
}
