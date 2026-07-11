let terminalInstance = null;
let inputHandler = null;

export const setTerminal = (terminal) => {
  terminalInstance = terminal;
};

export const getTerminal = () => terminalInstance;

export const writeToTerminal = (text) => {
  terminalInstance?.write(text);
};

export const writelnToTerminal = (text) => {
  terminalInstance?.writeln(text);
};

export const clearTerminal = () => {
  terminalInstance?.clear();
};

export const setInputHandler = (handler) => {
  inputHandler = handler;
};

export const getInputHandler = () => inputHandler;