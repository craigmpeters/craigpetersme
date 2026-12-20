---
title: Diagrams
---

::diagram
---
title: My network
template: network
---
::

::diagram
---
theme: dark
fullscreen: false
---
```text
sequenceDiagram
    Client->>App: Hello
```
::

```mermaid
flowchart TD
    Foo --> Bar
```

```js
const foo = 42
```

::diagram
---
source: |
  flowchart TD
    First --> Second
---
::

::diagram{template="architecture"}
::

::diagram{template="authentication"}
::

::diagram{template="api"}
::

::diagram{template="comparison"}
::

::diagram{template="decision"}
::

::diagram{template="process"}
::

::diagram{template="sequence"}
::

```mermaid
bad syntax
```
