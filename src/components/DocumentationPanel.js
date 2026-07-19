import React, { useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import '../styles/components/DocumentationPanel.css';

const DocumentationPanel = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoc, setSelectedDoc] = useState('intro');

  const documentation = {
    intro: {
      title: 'OlChikiLang Introduction',
      content: `OlChikiLang is a programming language designed for simplicity and elegance.

## Key Features:
- Simple syntax
- Dynamic typing
- Built-in data structures
- Rich standard library
- Community-driven development`,
    },
    keywords: {
      title: 'Keywords',
      content: `Reserved keywords in OlChikiLang:

- let: Variable declaration
- const: Constant declaration
- function: Function definition
- if/else: Conditional statements
- for/while: Loops
- return: Return value
- class: Class definition
- import: Import modules
- export: Export modules`,
    },
    functions: {
      title: 'Built-in Functions',
      content: `Common built-in functions:

- print(value): Output to console
- len(array): Get array length
- type(value): Get value type
- range(start, end): Create range
- str(value): Convert to string
- int(value): Convert to integer
- sum(array): Sum array elements`,
    },
    examples: {
      title: 'Code Examples',
      content: `## Hello World:
print("Hello, World!")

## Variables:
let x = 10
let y = 20
print(x + y)

## Functions:
function add(a, b) {
  return a + b
}

## Loops:
for i in range(1, 10) {
  print(i)
}`,
    },
  };

  const docs = Object.entries(documentation).map(([key, doc]) => ({
    key,
    ...doc,
  }));

  const filtered = docs.filter((doc) =>
    doc.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentDoc = documentation[selectedDoc];

  return (
    <div className="documentation-panel">
      <div className="docs-header">
        <div className="docs-search">
          <FiSearch size={16} />
          <input
            type="text"
            placeholder="Search documentation..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="docs-layout">
        <div className="docs-sidebar">
          {filtered.map((doc) => (
            <button
              key={doc.key}
              className={`doc-link ${selectedDoc === doc.key ? 'active' : ''}`}
              onClick={() => setSelectedDoc(doc.key)}
            >
              {doc.title}
            </button>
          ))}
        </div>

        <div className="docs-content">
          <h2>{currentDoc.title}</h2>
          <pre>{currentDoc.content}</pre>
        </div>
      </div>
    </div>
  );
};

export default DocumentationPanel;
