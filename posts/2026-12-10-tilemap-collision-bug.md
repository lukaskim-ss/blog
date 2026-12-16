---
title: '타일맵 충돌 버그, 반나절의 기록'
date: '2026-12-10'
category: gamedev
tags: ['devlog', 'godot', 'debugging', 'sample']
summary: '캐릭터가 타일 경계에서 가끔 벽을 뚫는 버그를 추적한 기록(샘플 글). 원인은 좌표 반올림 한 줄이었다. 시퀀스 다이어그램과 코드 diff로 정리했다.'
---

> **샘플 글**: 이 글은 블로그의 `.md` 기능(코드 diff, 시퀀스 다이어그램)을 보여주기 위한 샘플입니다. 실제 개발 기록이 아닙니다.

캐릭터가 타일 경계를 빠르게 지나갈 때 가끔 벽을 뚫고 지나가는 버그가 있었다. 재현이 잘 안 돼서 반나절이 걸렸다.

## 어떤 순서로 처리되나

이동 한 번이 처리되는 순서를 그려 보니 문제가 보였다. 충돌 검사는 반올림한 좌표로, 실제 이동은 반올림 전 좌표로 하고 있었다.

```mermaid
sequenceDiagram
  participant 입력
  participant 플레이어
  participant 타일맵
  입력->>플레이어: 이동 방향
  플레이어->>플레이어: 새 위치 계산 (실수 좌표)
  플레이어->>타일맵: 충돌 검사 (반올림한 좌표)
  타일맵-->>플레이어: 막힘 없음
  플레이어->>플레이어: 실수 좌표로 이동 → 벽 안쪽
```

## 고친 코드

충돌 검사와 이동에 같은 좌표를 쓰도록 바꿨다.

```diff
 func try_move(delta_pos: Vector2) -> void:
     var next := position + delta_pos
-    var cell := tilemap.local_to_map(next.round())
+    var cell := tilemap.local_to_map(next)
     if tilemap.get_cell_source_id(0, cell) != -1:
         return
     position = next
```

## 배운 것

- 재현이 안 되는 버그는 처리 순서를 그림으로 그려 보면 빨리 찾는다.
- 좌표를 정수로 바꾸는 곳은 한 군데로 모으는 게 안전하다.
