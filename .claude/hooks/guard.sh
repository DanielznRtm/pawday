#!/bin/bash
# Bloqueia comandos que quebram as regras da competição ou pulam o quality gate.
COMMAND=$(jq -er '.tool_input.command // ""') || { echo "Bloqueado: comando ilegível" >&2; exit 2; }
block() { echo "Bloqueado: $1" >&2; exit 2; }

[[ "$COMMAND" =~ (https?://|curl|wget).*petfinder\.my ]] && block "a regra 6.a proíbe acesso automático ao petfinder.my"
[[ "$COMMAND" =~ --no-verify ]] && block "não pule o hook de pré-commit"
[[ "$COMMAND" =~ git.*push.*(--force|[[:space:]]-f([[:space:]]|$)) ]] && block "force push não é permitido"
exit 0
