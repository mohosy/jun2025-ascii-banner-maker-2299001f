var titleInput = document.getElementById('title');
var borderInput = document.getElementById('border');
var makeBtn = document.getElementById('make');
var copyBtn = document.getElementById('copy');
var output = document.getElementById('output');

makeBtn.onclick = function () {
  output.textContent = buildBanner();
};

copyBtn.onclick = async function () {
  var text = output.textContent || buildBanner();
  output.textContent = text;

  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    // clipboard can fail in some browsers; keep silent
  }
};

output.textContent = buildBanner();

function buildBanner() {
  var title = titleInput.value.trim();
  if (!title) title = 'untitled';

  var border = borderInput.value.trim();
  if (!border) border = '#';
  border = border[0];

  var upper = title.toUpperCase();
  var line = border.repeat(upper.length + 8);

  return [
    line,
    border + '  ' + upper + '  ' + border,
    line,
    '',
    border + border + ' generated with ASCII Banner Maker ' + border + border
  ].join('\n');
}
