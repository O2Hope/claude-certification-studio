import React, { useEffect, useRef } from "react";
import { editor } from "monaco-editor/editor/editor.api.js";
import "monaco-editor/editor/common/services/treeViewsDndService.js";
import "monaco-editor/editor/contrib/codelens/browser/codeLensCache.js";
import "monaco-editor/languages/definitions/javascript/register.js";
import "monaco-editor/languages/definitions/typescript/register.js";
import "monaco-editor/editor/browser/coreCommands.js";
import "monaco-editor/editor/contrib/bracketMatching/browser/bracketMatching.js";
import "monaco-editor/editor/contrib/clipboard/browser/clipboard.js";
import "monaco-editor/editor/contrib/hover/browser/hoverContribution.js";
import "monaco-editor/editor/contrib/parameterHints/browser/parameterHints.js";
import "monaco-editor/editor/contrib/snippet/browser/snippetController2.js";
import "monaco-editor/editor/contrib/suggest/browser/suggestController.js";
import "monaco-editor/editor/contrib/wordOperations/browser/wordOperations.js";
import "monaco-editor/editor/contrib/tokenization/browser/tokenization.js";
import "monaco-editor/editor/contrib/toggleTabFocusMode/browser/toggleTabFocusMode.js";
import "./node_modules/monaco-editor/esm/vs/base/browser/ui/codicons/codicon/codicon.css";
import { javascriptDefaults } from "monaco-editor/language/typescript/monaco.contribution.js";
import EditorWorker from "monaco-editor/editor/editor.worker.js?worker";
import LanguageWorker from "monaco-editor/language/typescript/ts.worker.js?worker";
import { ListTree } from "lucide-react";

self.MonacoEnvironment = {
  getWorker(_, language) {
    return language === "typescript" || language === "javascript"
      ? new LanguageWorker()
      : new EditorWorker();
  },
};
javascriptDefaults.setCompilerOptions({
  ...javascriptDefaults.getCompilerOptions(),
  checkJs: true,
});
javascriptDefaults.setDiagnosticsOptions({
  noSemanticValidation: false,
  noSyntaxValidation: false,
});

export default function CodeEditor({ code, onChange, ts }) {
  const container = useRef(null);
  const instance = useRef(null);
  const latest = useRef({ code, onChange });
  latest.current = { code, onChange };
  useEffect(() => {
    const language = ts ? "typescript" : "javascript";
    const model = editor.createModel(latest.current.code, language);
    model.updateOptions({ tabSize: 2, insertSpaces: true });
    const view = editor.create(container.current, {
      model,
      ariaLabel: "Solution",
      theme: "vs-dark",
      automaticLayout: true,
      fontSize: 15,
      lineHeight: 24,
      lineNumbersMinChars: 2,
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      padding: { top: 14, bottom: 14 },
      wordWrap: "on",
      folding: false,
      quickSuggestions: true,
      suggestOnTriggerCharacters: true,
      fixedOverflowWidgets: true,
      stickyScroll: { enabled: false },
      scrollbar: { alwaysConsumeMouseWheel: false },
    });
    instance.current = view;
    const sub = model.onDidChangeContent(() =>
      latest.current.onChange(model.getValue()),
    );
    return () => {
      instance.current = null;
      sub.dispose();
      view.dispose();
      model.dispose();
    };
  }, [ts]);
  useEffect(() => {
    const view = instance.current;
    if (view && view.getValue() !== code) view.setValue(code);
  }, [code]);
  function suggest() {
    instance.current.focus();
    instance.current.trigger("toolbar", "editor.action.triggerSuggest");
  }
  return (
    <div className="lab-editor">
      <div className="editor-bar">
        <span>solve.{ts ? "ts" : "js"}</span>
        <button
          type="button"
          onClick={suggest}
          aria-keyshortcuts="Control+Space"
        >
          <ListTree />
          Suggest <kbd>Ctrl + Space</kbd>
        </button>
      </div>
      <div ref={container} className="editor-area" />
    </div>
  );
}
