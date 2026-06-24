const vscode = require("vscode");
const path = require("path");
const { spawn } = require("child_process");

/**
 * Runs the Python formatter script, piping `input` to its stdin and resolving
 * with whatever it writes to stdout.
 */
function runFormatter(pythonPath, scriptPath, input) {
  return new Promise((resolve, reject) => {
    const proc = spawn(pythonPath, [scriptPath]);

    let stdout = "";
    let stderr = "";

    proc.stdout.on("data", (chunk) => (stdout += chunk));
    proc.stderr.on("data", (chunk) => (stderr += chunk));
    proc.on("error", reject);
    proc.on("close", (code) => {
      if (code === 0) {
        resolve(stdout);
      } else {
        reject(new Error(stderr || `Formatter exited with code ${code}`));
      }
    });

    proc.stdin.write(input);
    proc.stdin.end();
  });
}

function activate(context) {
  const disposable = vscode.commands.registerCommand(
    "htmlStyleFormatter.formatSelection",
    async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        vscode.window.showWarningMessage("No active editor.");
        return;
      }

      const selection = editor.selection;
      if (selection.isEmpty) {
        vscode.window.showWarningMessage("Select some HTML first.");
        return;
      }

      const config = vscode.workspace.getConfiguration("htmlStyleFormatter");
      const pythonPath = config.get("pythonPath", "python3");
      const scriptPath = path.join(context.extensionPath, "format.py");

      const input = editor.document.getText(selection);

      try {
        const formatted = await runFormatter(pythonPath, scriptPath, input);
        await editor.edit((editBuilder) => {
          editBuilder.replace(selection, formatted);
        });
      } catch (err) {
        vscode.window.showErrorMessage(
          `HTML style formatting failed: ${err.message}`
        );
      }
    }
  );

  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = { activate, deactivate };
