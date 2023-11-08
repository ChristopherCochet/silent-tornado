"use client";
import { CodeHighlightNode, CodeNode } from "@lexical/code";
import { AutoLinkNode, LinkNode } from "@lexical/link";
import { ListItemNode, ListNode } from "@lexical/list";
import { TRANSFORMERS } from "@lexical/markdown";
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import LexicalErrorBoundary from "@lexical/react/LexicalErrorBoundary";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { MarkdownShortcutPlugin } from "@lexical/react/LexicalMarkdownShortcutPlugin";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { TableCellNode, TableNode, TableRowNode } from "@lexical/table";
import Card, { CardProps } from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import theme from "./Theme";
import AutoLinkPlugin from "./plugins/AutoLinkPlugin";
import CodeHighlightPlugin from "./plugins/CodeHighlightPlugin";
import InitialValuePlugin from "./plugins/InitialValuePlugin";
import OnChangePlugin from "./plugins/OnChangePlugin";
import ToolbarPlugin from "./plugins/ToolbarPlugin";
import "./styles.css";

export function Placeholder() {
  return <div className="editor-placeholder">Enter some rich text...</div>;
}

type LexicalRichTextInputProps = CardProps & {
  placeholder?: string;
  onChange: (value: string) => void;
  value: string;
};

export default function LexicalRichTextInput(props: LexicalRichTextInputProps) {
  const { value, onChange, placeholder, ...rest } = props;

  return (
    <Card {...rest}>
      <CardContent sx={{ minHeight: 200 }}>
        <LexicalComposer
          initialConfig={{
            namespace: "RichTextEditor",
            // The editor theme
            theme,
            // Handling of errors during update
            onError(error) {
              throw error;
            },
            // Any custom nodes go here
            nodes: [
              HeadingNode,
              ListNode,
              ListItemNode,
              QuoteNode,
              CodeNode,
              CodeHighlightNode,
              TableNode,
              TableCellNode,
              TableRowNode,
              AutoLinkNode,
              LinkNode,
            ],
          }}
        >
          <ToolbarPlugin />
          <InitialValuePlugin initialHtml={value} />
          <RichTextPlugin
            contentEditable={
              <ContentEditable className="editor-contenteditable" />
            }
            placeholder={<Placeholder />}
            ErrorBoundary={LexicalErrorBoundary}
          />
          <HistoryPlugin />
          <AutoFocusPlugin />
          <CodeHighlightPlugin />
          <ListPlugin />
          <LinkPlugin />
          <AutoLinkPlugin />
          <MarkdownShortcutPlugin transformers={TRANSFORMERS} />
          <OnChangePlugin onChange={onChange} />
        </LexicalComposer>
      </CardContent>
    </Card>
  );
}
