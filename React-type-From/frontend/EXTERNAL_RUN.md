# Running the frontend without VS Code integrated terminal

If your VS Code integrated terminal is blank or not working, here are a few ways you can run the project using the external Windows PowerShell terminal or a script.

Option 1 — Use PowerShell/CMD directly
- Open Start → Windows PowerShell or Command Prompt
- Navigate to the `frontend` directory

```powershell
cd C:\Users\Babita\Desktop\API\React-type-From\frontend
npm install  # only the first time or when dependencies changed
npm run dev
```

Option 2 — Run the provided script (powershell script opens new window)
- Double-click `frontend/tools/run-dev.ps1` from File Explorer
- Or right-click → Run with PowerShell

This starts the Vite dev server in a new PowerShell window so you can continue to use VS Code if the integrated terminal is unavailable.

Option 3 — Use a Task/Shortcut in VS Code
- Configure a task or use `package.json` scripts; as a fallback use the script above.

---

If none of these solutions work and you prefer, paste any errors or logs from PowerShell or Developer Tools into this file/issue and we can help diagnose further.