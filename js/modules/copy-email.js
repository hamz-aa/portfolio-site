// "Copy" button beside the email address. If the clipboard is blocked, the
// address is selected so it can be copied by hand.
const RESET_MS = 2000;

export function initCopyEmail() {
  const button = document.querySelector("[data-copy-email]");
  const link = document.querySelector("[data-email]");
  const status = document.querySelector("[data-copy-status]");
  if (!button || !link || !status) return;

  let timer = 0;

  const report = (label, message) => {
    button.textContent = label;
    status.textContent = message;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      button.textContent = "Copy";
      status.textContent = "";
    }, RESET_MS);
  };

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(link.textContent.trim());
      report("Copied", "Email address copied.");
    } catch (error) {
      window.getSelection().selectAllChildren(link);
      report("Selected", "Email address selected, ready to copy.");
    }
  });
}
