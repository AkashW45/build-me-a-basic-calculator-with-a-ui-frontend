// Test file for static/script.js
describe('Calculator UI logic', () => {
  let display;

  function getHtml() {
    return `
      <div id="display">0</div>
      <button data-value="7">7</button>
      <button data-value="8">8</button>
      <button data-value="9">9</button>
      <button data-action="add">+</button>
      <button data-value="4">4</button>
      <button data-value="5">5</button>
      <button data-value="6">6</button>
      <button data-action="subtract">-</button>
      <button data-value="1">1</button>
      <button data-value="2">2</button>
      <button data-value="3">3</button>
      <button data-action="multiply">*</button>
      <button data-value="0">0</button>
      <button data-value=".">.</button>
      <button data-action="equals">=</button>
      <button data-action="divide">/</button>
      <button data-action="clear">C</button>
    `;
  }

  beforeEach(() => {
    // Setup fresh DOM before each test
    document.body.innerHTML = getHtml();
    jest.resetModules();
    // Load the script; it will attach event listeners and initialise display
    require('./script.js');
    display = document.getElementById('display');
  });

  function clickButton(selector) {
    const button = document.querySelector(selector);
    if (button) {
      button.click();
    }
  }

  // Happy path: basic addition
  test('perform 5 + 3 = 8', () => {
    clickButton('[data-value="5"]');
    clickButton('[data-action="add"]');
    clickButton('[data-value="3"]');
    clickButton('[data-action="equals"]');
    expect(display.textContent).toBe('8');
  });

  // Edge case: decimal input – ignore extra dots
  test('entering multiple decimals is ignored (5.5)', () => {
    clickButton('[data-value="5"]');
    clickButton('[data-value="."]');
    clickButton('[data-value="."]'); // second dot should be ignored
    clickButton('[data-value="5"]');
    expect(display.textContent).toBe('5.5');
  });

  // Error path: division by zero
  test('division by zero shows Error', () => {
    clickButton('[data-value="8"]');
    clickButton('[data-action="divide"]');
    clickButton('[data-value="0"]');
    clickButton('[data-action="equals"]');
    expect(display.textContent).toBe('Error');
  });

  // Edge case: chaining operators (2 + 3 * 4 = 20)
  test('chaining operators works (2 + 3 * 4 = 20)', () => {
    clickButton('[data-value="2"]');
    clickButton('[data-action="add"]');
    clickButton('[data-value="3"]');
    clickButton('[data-action="multiply"]');
    clickButton('[data-value="4"]');
    clickButton('[data-action="equals"]');
    expect(display.textContent).toBe('20');
  });

  // Edge case: operator then equals (5 + = 10)
  test('pressing operator then equals repeats number (5 + = 10)', () => {
    clickButton('[data-value="5"]');
    clickButton('[data-action="add"]');
    clickButton('[data-action="equals"]');
    expect(display.textContent).toBe('10');
  });

  // Error path: equals without operator does nothing
  test('equals without operator leaves display unchanged', () => {
    clickButton('[data-value="7"]');
    clickButton('[data-action="equals"]');
    expect(display.textContent).toBe('7');
  });
});