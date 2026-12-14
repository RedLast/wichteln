import { readFileSync } from 'node:fs';
import { buildSync } from 'esbuild';
import { renderToStaticMarkup } from 'react-dom/server';
import { GuestShell, TicketPanel } from '../src/components/TicketRevealView';
import { buildStandaloneIndexHtml } from '../src/utils/standaloneExport';

export function renderGuestPage() {
  const views = ['damen', 'herren', 'missing', 'invalid'] as const;
  const { outputFiles } = buildSync({
    entryPoints: ['src/guest/pages.ts', 'src/guest/guest.css'],
    bundle: true,
    write: false,
    outdir: 'dist',
    loader: { '.woff2': 'dataurl' },
    target: ['safari15', 'chrome95'],
  });
  const assets = {
    shell: renderToStaticMarkup(<GuestShell />),
    templates: views.map(view =>
      `<template id="${view}">${renderToStaticMarkup(<TicketPanel view={view} />)}</template>`
    ).join('\n  '),
    css: outputFiles.find(file => file.path.endsWith('.css'))!.text,
    script: outputFiles.find(file => file.path.endsWith('.js'))!.text,
    license: readFileSync('node_modules/@fontsource-variable/noto-sans/LICENSE', 'utf8'),
  };
  return buildStandaloneIndexHtml(assets);
}
