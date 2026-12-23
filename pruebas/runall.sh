#!/bin/bash
for t in "$@"; do echo "== $t"; timeout 240 python3 $t.py 2>&1 | grep -iE "error|PE |CE |Traceback|exception" | head -6; done
