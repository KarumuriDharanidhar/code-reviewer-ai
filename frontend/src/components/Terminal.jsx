import { useEffect, useRef } from "react";
import { Terminal } from "xterm";
import { FitAddon } from "xterm-addon-fit";
import "xterm/css/xterm.css";

import { setTerminal } from "../services/terminalService";

export default function TerminalComponent() {
  const terminalRef = useRef(null);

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

    const fitAddon = new FitAddon();

    terminal.loadAddon(fitAddon);
    terminal.open(terminalRef.current);
    fitAddon.fit();

    // Register terminal globally
    setTerminal(terminal);

    terminal.writeln("=====================================");
    terminal.writeln("        CodeSense AI Terminal");
    terminal.writeln("=====================================");
    terminal.writeln("");
    terminal.write("$ ");

    let currentLine = "";

    terminal.onData((data) => {
      switch (data) {
        case "\r":
          terminal.write("\r\n");
          terminal.writeln("You typed: " + currentLine);
          currentLine = "";
          terminal.write("$ ");
          break;

        case "\u007F":
          if (currentLine.length > 0) {
            currentLine = currentLine.slice(0, -1);
            terminal.write("\b \b");
          }
          break;

        default:
          currentLine += data;
          terminal.write(data);
      }
    });

    const handleResize = () => fitAddon.fit();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      terminal.dispose();
    };
  }, []);

  return (
    <div
      ref={terminalRef}
      style={{
        width: "100%",
        height: "320px",
        borderRadius: "8px",
        overflow: "hidden",
        border: "1px solid #333",
      }}
    />
  );
}