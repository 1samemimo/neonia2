#!/bin/bash
# repite la misma orden del motor hasta que termine; cada 10 minutos suelta el turno para otras pruebas
cd /home/claude/work/balance; echo $$ > motor.pid
while true;do python3 -P motor.py "$@" --seg 600 >> motor/salida.txt 2>&1;c=$?;[ $c -ne 3 ] && break;sleep 6;done; echo "FIN código $c" >> motor/salida.txt; rm -f motor.pid
