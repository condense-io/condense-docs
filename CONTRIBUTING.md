# Contribute to the Condense docs

Anyone with a GitHub account can suggest a change to these docs. You edit your own copy of the repo, called a fork, then open a pull request (PR) for the Condense team to review.

Everything you submit is public, so leave out passwords, tokens and customer data.

- [Small fix: edit in the browser](#small-fix-edit-in-the-browser)
- [Larger change: one-time setup](#larger-change-one-time-setup)
- [Fork the repo and raise a PR](#fork-the-repo-and-raise-a-pr)
- [After you raise the PR](#after-you-raise-the-pr)
- [If something goes wrong](#if-something-goes-wrong)

## Small fix: edit in the browser

For a typo or a change to one page, you don't need to install anything.

1. Sign in to GitHub and open the file you want to change.
2. Select the **pencil icon**. If GitHub asks you to fork the repository, accept.
3. Make your change, then select **Commit changes** or **Propose changes**.
4. Select **Create pull request**, add a title and a short description, and submit it.

## Larger change: one-time setup

You need Git and the GitHub CLI (`gh`). Do this once per computer.

1. Install [Git](https://git-scm.com/downloads) and the [GitHub CLI](https://cli.github.com). On a Mac with Homebrew:

   ```bash
   brew install git gh
   ```

2. Check that both work. Each command should print a version number.

   ```bash
   git --version
   gh --version
   ```

3. Log in to GitHub. Choose **GitHub.com**, then **HTTPS**, then **Yes** to authenticate Git, then **Login with a web browser**.

   ```bash
   gh auth login
   ```

4. Set the name and email that will appear on your commits. Both are public. GitHub offers a private `noreply` address in your account's email settings.

   ```bash
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   ```

## Fork the repo and raise a PR

1. Fork the repo and download your fork. This creates a `condense-docs` folder where `origin` is your fork and `upstream` is the Condense repo.

   ```bash
   gh repo fork condense-io/condense-docs --clone
   cd condense-docs
   gh repo set-default condense-io/condense-docs
   ```

2. Create a branch. Replace `fix-setup-steps` with a short name for your change.

   ```bash
   git checkout -b fix-setup-steps
   ```

3. Make your edits. The [README](README.md#where-things-are) lists what each folder holds.

4. Preview the site (optional). You need [Node.js](https://nodejs.org) 20 or later. Open `http://localhost:3000` to see your changes, and press **Ctrl + C** to stop.

   ```bash
   npm install -g mint
   mint dev
   ```

5. Check which files you changed, then commit them.

   ```bash
   git status
   git add .
   git commit -m "Fix setup steps"
   ```

6. Push the branch to your fork. `HEAD` means the branch you are on.

   ```bash
   git push -u origin HEAD
   ```

7. Open the PR in your browser.

   ```bash
   gh pr create --web
   ```

8. Check that the PR goes from your fork to `condense-io/condense-docs`, branch `main`. Describe what you changed and why, then select **Create pull request**.

## After you raise the PR

We review every pull request before it goes live. If we ask for changes, edit the files on the same branch and push again. The PR updates by itself.

```bash
git add .
git commit -m "Address review comments"
git push
```

For your next contribution, you don't need to fork again. Start a new branch from the latest version of the docs:

```bash
git fetch upstream
git checkout -b my-next-change --no-track upstream/main
```

Then continue from step 3 of [Fork the repo and raise a PR](#fork-the-repo-and-raise-a-pr).

## If something goes wrong

| What you see | Why | What to run |
| --- | --- | --- |
| Git asks for a username and password, or says `Password authentication is not supported` | Git isn't using your GitHub login | `gh auth setup-git`, then push again |
| `Permission denied` or `error: 403` when you push | You cloned the Condense repo directly instead of your fork | `gh repo fork --remote`, then push again |
| `No default remote repository has been set` | `gh` doesn't know which repo the PR is for | `gh repo set-default condense-io/condense-docs` |
| `command not found: gh` | The GitHub CLI isn't installed | Install it from [cli.github.com](https://cli.github.com) |

Still stuck, or prefer not to edit the docs yourself? [Open an issue](https://github.com/condense-io/condense-docs/issues) and describe the problem.
