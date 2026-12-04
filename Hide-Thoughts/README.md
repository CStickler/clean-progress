# Hide-Thoughts (`hide-thoughts`)

At session start, adds `"claudeCode.newLook": true` to each VS Code user settings file on the machine (Code, Insiders, VSCodium, OSS; Linux, macOS, Windows) that doesn't name the key yet. The new look folds away short empty "Thought for Ns" rows, which no render hook can reach. The key goes right after the opening `{`, so comments survive. Reload the window once after.

Setting `enabled`: `on` or `off`. Pairs with Clean-Progress, which moves tool calls out of the chat; this folds away the short thinking rows that are left.
