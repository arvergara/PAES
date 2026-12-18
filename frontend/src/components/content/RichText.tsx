import { Fragment } from 'react';

/** Renderiza texto con **negrita** y saltos de línea, sin HTML arbitrario. */
export function RichText({ text, className }: { text: string; className?: string }) {
  const paragraphs = text.split('\n\n');
  return (
    <>
      {paragraphs.map((para, pIdx) => (
        <p key={pIdx} className={className}>
          {para.split('\n').map((line, lIdx) => (
            <Fragment key={lIdx}>
              {lIdx > 0 && <br />}
              {line.split(/(\*\*[^*]+\*\*)/g).map((chunk, cIdx) =>
                chunk.startsWith('**') && chunk.endsWith('**') ? (
                  <strong key={cIdx} className="font-semibold text-white">
                    {chunk.slice(2, -2)}
                  </strong>
                ) : (
                  <Fragment key={cIdx}>{chunk}</Fragment>
                )
              )}
            </Fragment>
          ))}
        </p>
      ))}
    </>
  );
}
