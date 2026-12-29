# 얼굴과 몸을 만드는 도구

`assets/people.bin`, `player.glb`, `skin*.webp`, `hair_len*.webp`, `eyes/lash.webp`를 만든 파이썬 코드입니다.
게임을 고치거나 빌드할 때는 필요 없고, 얼굴이나 몸 모양을 새로 만들 때만 씁니다.

- 바탕 자료는 MakeHuman의 기본 몸과 피부(CC0)이고, npm `ara3d-data@1.4.0`의 `assets` 폴더에서 읽습니다. 6명은 모두 지어낸 인물이고, 얼굴 앞모습은 ChatGPT가 그린 가상 인물 사진입니다.
- 신발은 모양만 바탕 자료를 쓰고, 무늬는 `src/06-materials.js`에서 새로 그립니다. 바탕 자료의 신발 그림에는 실제 제조사 무늬가 있으니 쓰지 않습니다.
- 유니폼에 가려지는 몸통 피부는 결과에 넣지 않습니다.

필요한 것: Python 3, `numpy`, `scipy`, `Pillow`, `bpy`(블렌더).
환경 변수 `NC_WORK`는 중간 결과를 둘 폴더, `NC_DATA`는 바탕 자료의 `assets` 폴더입니다.
`NC_WORK`에는 처음 뼈대인 `player_orig.glb`(커밋 `bba05ed`의 `assets/player.glb`)를 넣어 둡니다.

| 순서 | 파일 | 하는 일 |
|---|---|---|
| 1 | `dec`, `mh`, `glb` | 바탕 자료와 뼈대 읽기 |
| 2 | `shape`, `fit`, `people` | 6명의 얼굴과 몸, 넓은 어깨 |
| 2-1 | `rend`, `detect`, `port` | 앞모습 사진의 특징점(MediaPipe)을 찾아 머리 모양을 맞추기 |
| 3 | `mesh`, `cloth`, `sim` | 신발, 양말, 유니폼 |
| 4 | `paint` | 피부, 머리카락, 수염 |
| 5 | `pics`, `build`, `save` | `assets/`에 저장 |

작업 폴더 밖에서 처음부터 끝까지 다시 돌려 본 적은 없어서, 경로를 맞추는 손질이 필요할 수 있습니다.
