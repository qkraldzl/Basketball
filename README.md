# 네온 코트

브라우저에서 바로 하는 3D 농구 게임이에요. 친구와 1대1, 3대3, 기술 연습, 도전 5가지가 있어요.

## 친구와 1대1 하기 (가입, 계정 필요 없음)

1. https://qkraldzl.github.io/Basketball/ 를 열어요.
2. **친구와 1대1**을 누르고 코트를 골라요. 선수는 **선수 선택**에서 미리 골라 둬요.
3. **친구에게 보내기**(컴퓨터는 **링크 복사**)로 링크를 보내요.
4. 친구가 링크를 누르면 바로 들어오고, 잠시 뒤 경기가 시작돼요.

방 번호 6자리를 불러 주고 **번호로 들어가기**를 눌러도 돼요.

## 주소 켜기 (처음 한 번)

저장소의 **Settings → Pages → Build and deployment**에서
Source는 **Deploy from a branch**, Branch는 게임이 있는 브랜치와 **/ (root)** 를 고르고 **Save**를 눌러요.
1~2분 뒤 위 주소가 열려요.

## 고치고 다시 만들기

`src/`를 고친 뒤 Node.js로 만들어요. 따로 설치할 것은 없어요.

```
node build.mjs            # index.html (웹 주소용)
node build.mjs artifact   # dist/artifact.html (클로드 아티팩트용)
```

자세한 구조는 [CLAUDE.md](CLAUDE.md)에 있어요.
글꼴 Barlow, Black Han Sans는 OFL 허가를 따르고 [licenses](licenses)에 있어요.
