"""Read word positions from a synthetic statement using native Tesseract."""

import argparse
import json
import time

from tesserocr import OEM, PSM, RIL, PyTessBaseAPI, iterate_level


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("image")
    parser.add_argument("tessdata")
    parser.add_argument("width", type=int)
    args = parser.parse_args()

    started = time.perf_counter()
    words = []
    with PyTessBaseAPI(path=args.tessdata, lang="ind", oem=OEM.LSTM_ONLY, psm=PSM.SPARSE_TEXT) as engine:
        engine.SetImageFile(args.image)
        engine.Recognize()
        iterator = engine.GetIterator()
        if iterator:
            for word in iterate_level(iterator, RIL.WORD):
                text = word.GetUTF8Text(RIL.WORD)
                box = word.BoundingBox(RIL.WORD)
                if not text or not box:
                    continue
                left, top, _, bottom = box
                words.append({
                    "text": text,
                    "x": left / args.width,
                    "y": (top + bottom) / (2 * args.width),
                    "height": (bottom - top) / args.width,
                    "confidence": word.Confidence(RIL.WORD),
                })
    print(json.dumps({"words": words, "ms": round((time.perf_counter() - started) * 1000)}))


if __name__ == "__main__":
    main()
