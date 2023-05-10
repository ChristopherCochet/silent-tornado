"use client";

import { $generateNodesFromDOM } from "@lexical/html";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { $getRoot, CLEAR_HISTORY_COMMAND } from "lexical";
import { useLayoutEffect } from "react";

type Props = {
	initialHtml?: string;
};

const InitialValuePlugin = (props: Props) => {
	const { initialHtml = "" } = props;
	const [editor] = useLexicalComposerContext();

	useLayoutEffect(() => {
		if (editor && initialHtml) {
			editor.update(() => {
				const domParser = new DOMParser();
				const dom = domParser.parseFromString(initialHtml, "text/html");
				const nodes = $generateNodesFromDOM(editor, dom);

				const root = $getRoot();
				root.clear();

				const selection = root.select();
				selection.removeText();
				selection.insertNodes(nodes);
				editor.dispatchCommand(CLEAR_HISTORY_COMMAND, void 0);
			});
		}
	}, []);

	return null;
};

export default InitialValuePlugin;
