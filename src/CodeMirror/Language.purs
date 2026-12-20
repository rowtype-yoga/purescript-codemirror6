module CodeMirror.Language (Language, Token, load, extension, highlightLines) where

import Prelude (Unit)

import CodeMirror (Extension)
import Data.Nullable (Nullable)
import Effect (Effect)

-- | One run of text. className contains Lezer's space-separated tok-* classes,
-- | or the empty string for unstyled source. No HTML is produced.
type Token = { text :: String, className :: String }

foreign import data Language :: Type

-- | Load the grammar matching a filename. Unknown names and unavailable
-- | grammars deliver null. Only the matching language is loaded.
foreign import load :: String -> (Nullable Language -> Effect Unit) -> Effect Unit

foreign import extension :: Language -> Extension

-- | Parse a whole document, then group tokens by line (including empty lines).
-- | Joining each line's text and interspersing LF recovers the original source.
foreign import highlightLines :: Language -> String -> Array (Array Token)
