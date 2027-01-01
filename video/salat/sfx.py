# Quiet swish/pen/pop effects timed to the drawings -> public/sfx.wav.
import wave, pathlib
import numpy as np
SR, FPS, DUR = 48000, 30, 1730 / 30
rng = np.random.default_rng(1)
out = np.zeros(int(SR * DUR))
def add(frame, sig, gain):
    i = int(frame / FPS * SR); sig = sig[:len(out) - i]; out[i:i + len(sig)] += sig * gain
def noise(sec, lo, hi):
    n = int(SR * sec); s = np.fft.rfft(rng.standard_normal(n)); f = np.fft.rfftfreq(n, 1 / SR)
    s[(f < lo) | (f > hi)] = 0; x = np.fft.irfft(s, n); return x / np.abs(x).max()
def swish(sec, lo=500, hi=5000):
    x = noise(sec, lo, hi); return x * np.sin(np.pi * np.linspace(0, 1, len(x))) ** 2
def pen(sec):
    x = noise(sec, 1800, 7000); t = np.arange(len(x)) / SR
    return x * np.sin(np.pi * np.linspace(0, 1, len(x))) * (.65 + .35 * np.sin(2 * np.pi * 19 * t))
def pop(f0=420):
    t = np.arange(int(SR * .13)) / SR
    return np.sin(2 * np.pi * (f0 * t + 900 * t ** 2)) * np.exp(-t * 38) * np.minimum(1, t * 900)
def bell(f0):
    t = np.arange(int(SR * 1.6)) / SR
    return sum(a * np.sin(2 * np.pi * f0 * m * t) * np.exp(-t * d) for m, a, d in ((1, .6, 3), (2, .25, 5), (3.01, .12, 8))) * np.minimum(1, t * 400)
S = lambda t: round(t * 30)
for t in (1.5, 6.2, 15.4, 31.6, 39.1, 54.4): add(max(0, S(t) - 3), swish(.35), .12)
add(S(.3), pop(500), .14); add(S(.38), pop(620), .12); add(S(2.5), swish(.55, 900, 7000), .15); add(S(4.22), pop(300), .18)
for k, t in enumerate((6.9, 7.3, 8.1, 8.5, 8.95)): add(S(t), bell(784 * 2 ** (k / 6)), .05)
add(S(9.95), swish(.75, 1200, 7000), .10); add(S(12.45), noise(.45, 1500, 8000) * np.linspace(1, .2, int(SR * .45)), .09); add(S(13.0), swish(.5), .12)
for i in range(8): add(S(15.4 + i * .06), pop(170 + 25 * (i % 3)), .12)
add(S(17.5), swish(.5, 200, 2000), .16); add(S(18.55), pop(300), .13); add(S(19.3), swish(.25, 900, 7000), .15); add(S(19.57), pop(140), .30)
add(S(22.1), swish(.5, 300, 2500), .09)
for i in range(5): add(S(23.45 + i * .17), pop(260), .07)
add(S(24.78), pop(110), .32); add(S(25.05), pen(.4), .08); add(S(29.15), swish(.3, 200, 2000), .14)
for k, f0 in enumerate((784, 988, 1175)): add(S(29.35) + k * 2, bell(f0), .06)
add(S(32.45), pop(360), .12); add(S(32.8), pen(.35), .08)
for t in (33.25, 33.7): add(S(t), pop(260), .2)
add(S(33.75), pen(.35), .08)
for i in range(11): add(S(35.2 + i * .08), pop(500 + 45 * i), .06)
add(S(36.1), bell(1046.5), .07)
for i in range(16): add(S(39.25 + i * .15 if i < 2 else 40.5 + (i - 2) * .075), pop(340 + 40 * (i % 6)), .10)
for t in (45.05, 45.4, 45.75, 46.0, 46.1): add(S(t), noise(.5, 80, 1400) * np.exp(-np.arange(int(SR * .5)) / SR * 9), .12)
add(S(48.45), swish(.45, 300, 3000), .16); add(S(49.55), noise(.5, 900, 9000) * np.exp(-np.arange(int(SR * .5)) / SR * 5), .16); add(S(49.57), pop(110), .30)
for i in range(7): add(S(51.5 + i * .11), pop(420 + 50 * i), .09)
add(S(51.95), pen(.5), .06)
for t in (54.5, 55.35, 56.3):
    add(S(t), pop(300), .13)
    for i in range(4): add(S(t + .5 + i * .11), noise(.07, 1200, 6000) * np.linspace(1, 0, int(SR * .07)), .10)
pcm = (np.clip(out, -1, 1) * 32767).astype('<i2')
with wave.open(str(pathlib.Path(__file__).parent / 'public/sfx.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
