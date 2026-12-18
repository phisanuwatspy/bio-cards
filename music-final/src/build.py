#!/usr/bin/env python3
"""Build music-final/index.html from src parts.
page.html (CSS + markup) + inst.js (instrument drawings) + data.js (question bank)
+ app.js (lessons; /*QUIZ*/ marks where quiz.js goes).
Usage: python3 music-final/src/build.py   then bump VERSION in music-final/sw.js"""
import os
d = os.path.dirname(os.path.abspath(__file__))
r = lambda n: open(os.path.join(d, n), encoding='utf-8').read()
app = r('app.js').replace('/*Q_HERE*/', r('data.js')).replace('/*QUIZ*/', r('quiz.js'))
page = r('page.html').replace('/*@INS*/', r('inst.js')).replace('/*@DATA*/', '').replace('/*@APP*/', app)
assert '/*Q_HERE*/' not in page and '/*QUIZ*/' not in page
open(os.path.join(d, '..', 'index.html'), 'w', encoding='utf-8').write(page)
print('built', len(page), 'bytes')
