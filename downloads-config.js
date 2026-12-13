/* Fill both HTTPS URLs after uploading the files to public file storage.
   Prefer GitHub Releases assets (not files committed to a Git repository).
   Example: https://github.com/OWNER/REPO/releases/download/v1.0.0/FILE.exe
   Empty URLs intentionally disable downloads on the public site. */
window.DOWNLOADS = {
  installer: {
    url: "https://github.com/khwanmasaw-cpu/ChangSangket-Downloads/releases/download/v1.0.0/ChangSangket-Setup-1.0.0-Windows-x64.exe",
    filename: 'ChangSangket-Setup-1.0.0-Windows-x64.exe',
    bytes: 1018686573,
    sha256: '68d2c46696c26f3b7ea00d8fd125af6c5b98e430908534192da0796838ccfc08'
  },
  dataset: {
    url: "https://github.com/khwanmasaw-cpu/ChangSangket-Downloads/releases/download/v1.0.0/Data_showCase.zip",
    filename: 'Data_showCase.zip',
    bytes: 201764248,
    sha256: '458f566cee9db4851ba4b5d8e1e72db08174f3d23969d7bd6a15e8d2933bd0f4'
  }
};
