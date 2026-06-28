import React, { useState, useRef, useEffect } from 'react';

const MockTerminal = ({ initialFileSystem, onCommand }) => {
  const [history, setHistory] = useState([
    { text: 'CyberHunt v1.0.4 Virtual Environment', type: 'info' },
    { text: 'Type "help" for available commands.', type: 'info' },
  ]);
  const [input, setInput] = useState('');
  const [currentPath, setCurrentPath] = useState(['home', 'user']);
  const terminalEndRef = useRef(null);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const getDirectory = (pathArr) => {
    let current = initialFileSystem;
    for (const segment of pathArr) {
      if (current[segment]) {
        current = current[segment];
      } else {
        return null;
      }
    }
    return current;
  };

  const handleCommand = (cmdStr) => {
    const parts = cmdStr.trim().split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    let output = null;
    let outputType = 'output';

    switch (cmd) {
      case 'help':
        output = 'Available commands: ls, cd, cat, pwd, grep, clear, help';
        break;
      case 'clear':
        setHistory([]);
        return;
      case 'pwd':
        output = '/' + currentPath.join('/');
        break;
      case 'ls':
        const dir = getDirectory(currentPath);
        if (dir && typeof dir === 'object') {
          output = Object.keys(dir).join('  ');
        } else {
          output = 'Error reading directory';
        }
        break;
      case 'cd':
        if (!args[0] || args[0] === '~') {
          setCurrentPath(['home', 'user']);
        } else if (args[0] === '..') {
          if (currentPath.length > 0) {
            setCurrentPath(currentPath.slice(0, -1));
          }
        } else if (args[0] === '/') {
            setCurrentPath([]);
        } else {
          const target = args[0].split('/').filter(p => p !== '');
          const newPath = [...currentPath, ...target];
          const checkDir = getDirectory(newPath);
          if (checkDir && typeof checkDir === 'object') {
            setCurrentPath(newPath);
          } else {
            output = `cd: no such directory: ${args[0]}`;
          }
        }
        break;
      case 'cat':
        if (!args[0]) {
          output = 'cat: missing operand';
        } else {
          const dirForCat = getDirectory(currentPath);
          if (dirForCat && typeof dirForCat[args[0]] === 'string') {
            output = dirForCat[args[0]];
          } else {
            output = `cat: ${args[0]}: No such file or directory`;
          }
        }
        break;
      case 'grep':
          if (args.length < 2) {
              output = 'Usage: grep [pattern] [file]';
          } else {
              const pattern = args[0];
              const fileName = args[1];
              const dirForGrep = getDirectory(currentPath);
              if (dirForGrep && typeof dirForGrep[fileName] === 'string') {
                  const content = dirForGrep[fileName];
                  const lines = content.split('\n');
                  const matches = lines.filter(line => line.includes(pattern));
                  output = matches.join('\n');
              } else {
                  output = `grep: ${fileName}: No such file or directory`;
              }
          }
          break;
      case '':
        break;
      default:
        output = `Command not found: ${cmd}`;
    }

    const newHistory = [...history, { text: `user@cyberhunt:~${currentPath.length > 0 ? '/' + currentPath.join('/') : ''}$ ${cmdStr}`, type: 'command' }];
    if (output) {
      newHistory.push({ text: output, type: outputType });
    }
    setHistory(newHistory);
    if (onCommand) {
        onCommand(cmdStr);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      handleCommand(input);
      setInput('');
    }
  };

  return (
    <div className="terminal-container p-3 mb-3" style={{ 
      backgroundColor: '#0a0a0a', 
      color: '#00ff41', 
      fontFamily: 'monospace',
      height: '100%',
      minHeight: '400px',
      overflowY: 'auto',
      borderRadius: '0',
      border: 'none',
      boxShadow: 'inset 0 0 10px #000'
    }}>
      <div className="terminal-history">
        {history.map((line, i) => (
          <div key={i} className={`mb-1 ${line.type === 'command' ? 'text-white' : ''}`} style={{ whiteSpace: 'pre-wrap' }}>
            {line.text}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>
      <form onSubmit={handleSubmit} className="d-flex align-items-center mt-2">
        <span className="me-2 text-info">user@cyberhunt:~{currentPath.length > 0 ? '/' + currentPath.join('/') : ''}$</span>
        <input
          type="text"
          className="terminal-input bg-transparent border-0 text-white flex-grow-1"
          style={{ outline: 'none', caretColor: '#00ff41' }}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoFocus
        />
      </form>
    </div>
  );
};

export default MockTerminal;
