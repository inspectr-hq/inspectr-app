# Release guide

## Update the UI dependency

After `@inspectr/ui` is published, the UI release workflow normally opens a dependency pull request here. Review and merge it into `main` before releasing the app.

For a manual update, replace `1.9.3` with the published UI version. Run this from the app repository on a branch for the dependency change.

```bash
npm install --save-dev @inspectr/ui@1.9.3
npm run build
```

Commit `package.json` and `package-lock.json` through your usual review process. Check that the dependency points to the npm package and that the lockfile matches.

## Release the app

From the app repository, update `main` after merging the dependency change.

```bash
git status
git switch main
git pull --ff-only
npm ci
npm audit fix
npm run build
```

With a clean working tree and npm and GitHub publishing credentials configured, run the release script.

```bash
npm run release
```

To choose a version bump directly, pass it through to `np`.

```bash
npm run release -- patch
# Or use minor, major, or an explicit version.
```

The script builds the app and runs `np --branch main`. The app version is independent of the UI version. Verify the published `@inspectr/app` version on npm and the GitHub release.

## GitHub Actions alternative

Open **Actions > Publish package to npm > Run workflow**, select `main`, and enter the desired version bump. The workflow builds the app and runs `np` with tests disabled. It requires `GH_PAT` and `NPM_TOKEN` secrets. Complete the build verification first.
