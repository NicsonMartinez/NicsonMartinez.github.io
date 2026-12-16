# Components

## File layout

```
index.html          ← page shell; loads src/main.tsx
src/
  main.tsx          ← entry point: mounts <App /> into #root
  App.tsx           ← root component
public/             ← copied into the build unchanged (gist images, later the resume PDF)
```

## Component tree

```
App                 ← placeholder heading and one line of text (foundation only)
```

The sections from the spec (intro, case studies, skills, experience, earlier work, contact, resume) become child components of `App` as they're built.
