import { Fragment, type ReactNode } from "react";
import type { Action, Block } from "@/i18n/blocks";
import "./Blocks.css";

/** Turns **double-asterisk** spans into <strong>. */
function rich(text: string): ReactNode {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>,
  );
}

function ActionLink({ action }: { action: Action }) {
  const cls =
    action.variant === "primary"
      ? "btn"
      : action.variant === "secondary"
        ? "btn btn--ghost"
        : "link";
  return (
    <a href={action.href} className={cls}>
      {action.label}
    </a>
  );
}

function Heading({ level = 2, children }: { level?: 2 | 3; children: ReactNode }) {
  const className = level === 2 ? "title blocks__h2" : "blocks__h3";
  if (level === 3) return <h3 className={className}>{children}</h3>;
  return (
    <h2 className={className}>
      <span>{children}</span>
    </h2>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "prose":
      return (
        <div className="blocks__prose">
          {block.heading && <Heading level={block.level}>{block.heading}</Heading>}
          {block.body.map((p, i) => (
            <p key={i} className="lead">
              {rich(p)}
            </p>
          ))}
        </div>
      );

    case "list":
      return (
        <div className="blocks__block">
          {block.heading && <Heading level={block.level}>{block.heading}</Heading>}
          {block.intro && <p className="lead blocks__intro">{rich(block.intro)}</p>}
          {block.variant === "number" ? (
            <ol className="blocks__list blocks__list--number">
              {block.items.map((item, i) => (
                <li key={i}>
                  <span aria-hidden="true" className="blocks__num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{rich(item)}</span>
                </li>
              ))}
            </ol>
          ) : (
            <ul className={`blocks__list blocks__list--${block.variant ?? "bullet"}`}>
              {block.items.map((item, i) => (
                <li key={i}>{rich(item)}</li>
              ))}
            </ul>
          )}
          {block.footnote && <p className="blocks__footnote">{rich(block.footnote)}</p>}
        </div>
      );

    case "cards":
      return (
        <div className="blocks__block">
          {block.heading && <Heading level={block.level}>{block.heading}</Heading>}
          {block.intro && <p className="lead blocks__intro">{rich(block.intro)}</p>}
          <div className={`blocks__cards blocks__cards--${block.columns ?? 2}`}>
            {block.items.map((item, i) => (
              <div key={i} className="blocks__card">
                {item.kicker && <span className="eyebrow eyebrow--note">{item.kicker}</span>}
                <h3 className="blocks__card-title">{item.title}</h3>
                <p className="blocks__card-text">{rich(item.text)}</p>
                {item.action && (
                  <p className="blocks__card-action">
                    <ActionLink action={item.action} />
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      );

    case "steps":
      return (
        <div className="blocks__block">
          {block.heading && <Heading>{block.heading}</Heading>}
          {block.intro && <p className="lead blocks__intro">{rich(block.intro)}</p>}
          <ol className="blocks__steps">
            {block.items.map((step, i) => (
              <li key={i} className="blocks__step">
                <span className="blocks__step-num">{i + 1}</span>
                <h3 className="blocks__step-title">{step.title}</h3>
                <p className="blocks__step-text">{rich(step.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      );

    case "table":
      return (
        <div className="blocks__block">
          {block.heading && <Heading>{block.heading}</Heading>}
          {block.intro && <p className="lead blocks__intro">{rich(block.intro)}</p>}
          <div className="blocks__table-wrap">
            <table className="blocks__table">
              <thead>
                <tr>
                  {block.columns.map((col) => (
                    <th key={col} scope="col">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) =>
                      j === 0 ? (
                        <th key={j} scope="row" data-label={block.columns[j]}>
                          {rich(cell)}
                        </th>
                      ) : (
                        <td key={j} data-label={block.columns[j]}>
                          {rich(cell)}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note && <p className="blocks__footnote">{rich(block.note)}</p>}
        </div>
      );

    case "faq":
      return (
        <div className="blocks__block">
          {block.heading && <Heading>{block.heading}</Heading>}
          <div className="blocks__faq">
            {block.items.map((item, i) => (
              <details key={i} className="blocks__faq-item">
                <summary>{item.q}</summary>
                <p>{rich(item.a)}</p>
              </details>
            ))}
          </div>
        </div>
      );

    case "callout":
      return (
        <div className={`blocks__callout blocks__callout--${block.tone ?? "lime"}`}>
          {block.title && <h3 className="blocks__callout-title">{block.title}</h3>}
          {block.body.map((p, i) => (
            <p key={i}>{rich(p)}</p>
          ))}
        </div>
      );

    case "cta":
      return (
        <div className="blocks__cta">
          <h2 className="title title--light">
            <span>{block.heading}</span>
          </h2>
          {block.text && <p className="lead blocks__cta-text">{rich(block.text)}</p>}
          <div className="blocks__cta-actions">
            {block.actions.map((action) => (
              <ActionLink key={action.label} action={action} />
            ))}
          </div>
        </div>
      );
  }
}

export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </>
  );
}
