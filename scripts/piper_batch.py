import json, sys, wave
from piper_tts import PiperVoice, SynthesisConfig

model, speaker, jobs, out = sys.argv[1:5]
voice = PiperVoice.load(model)
multi = voice.config.num_speakers > 1
# A little slower than normal speech, for children.
cfg = SynthesisConfig(speaker_id=int(speaker) if multi else None, length_scale=1.18, noise_scale=0.5, noise_w_scale=0.4)
for job in json.load(open(jobs)):
    with wave.open(f"{out}/{job['id']}.wav", "wb") as f:
        voice.synthesize_wav(job["text"], f, syn_config=cfg)
