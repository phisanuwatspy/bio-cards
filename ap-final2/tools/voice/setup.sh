#!/bin/bash
# ติดตั้งครั้งเดียวต่อ session (~3 นาที): bash setup.sh  ->  . /home/claude/tts/v/bin/activate
set -e
D=${VOICE_HOME:-/home/claude/tts}; mkdir -p $D/m; cd $D
[ -d v ] || python3 -m venv v
. v/bin/activate
pip install -q pythaitts sherpa-onnx soundfile numpy pythainlp onnxruntime
A=sherpa-onnx-zipformer-thai-2024-06-20
[ -d m/$A ] || { curl -fsSL -m 280 -o asr.tbz https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/$A.tar.bz2; tar xjf asr.tbz -C m; rm asr.tbz; }
which ffmpeg; echo OK
