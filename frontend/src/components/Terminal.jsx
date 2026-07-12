import {
  useEffect,
  useRef,
  forwardRef,
  useImperativeHandle,
} from "react";
import { Terminal } from "xterm";
import { FitAddon } from "xterm-addon-fit";
import "xterm/css/xterm.css";

const TerminalComponent = forwardRef((props, ref) => {
  const terminalRef = useRef(null);

  const xterm = useRef(null);
  const fitAddon = useRef(null);

  const waitingForInput = useRef(false);
  const currentInput = useRef("");
  const resolver = useRef(null);

  useImperativeHandle(ref, () => ({
    clear() {
      xterm.current.clear();
    },

    writeln(text) {
      xterm.current.writeln(text);
    },

    write(text) {
      xterm.current.write(text);
    },

    async requestInput(prompt = "Enter Input: ") {
      waitingForInput.current = true;

      currentInput.current = "";

      xterm.current.writeln("");
      xterm.current.write(prompt);

      return new Promise((resolve) => {
        resolver.current = resolve;
      });
    },
  }));

  useEffect(() => {
    const terminal = new Terminal({
      cursorBlink: true,
      fontSize: 15,
      fontFamily: "Consolas, monospace",

      theme: {
        background: "#1e1e1e",
        foreground: "#ffffff",
        cursor: "#ffffff",
      },
    });

    const fit = new FitAddon();

    terminal.loadAddon(fit);

    terminal.open(terminalRef.current);

    fit.fit();

    xterm.current = terminal;
    fitAddon.current = fit;

    terminal.writeln("=====================================");
    terminal.writeln("      CodeSense AI Terminal");
    terminal.writeln("=====================================");
    terminal.writeln("");
    terminal.write("$ ");

    terminal.onData((data) => {
      if (!waitingForInput.current) return;

      switch (data) {
        case "\r":
          terminal.write("\r\n");

          waitingForInput.current = false;

          if (resolver.current) {
            resolver.current(currentInput.current);
          }

          break;

        case "\u007F":
          if (currentInput.current.length > 0) {
            currentInput.current =
              currentInput.current.slice(0, -1);

            terminal.write("\b \b");
          }
          break;

        default:
          currentInput.current += data;

          terminal.write(data);
      }
    });

    const resize = () => fit.fit();

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);

      terminal.dispose();
    };
  }, []);

  return (
    <div
      ref={terminalRef}
      style={{
        width: "100%",
        height: "320px",
        border: "1px solid #333",
        borderRadius: "8px",
        overflow: "hidden",
      }}
    />
  );
});

export default TerminalComponent;