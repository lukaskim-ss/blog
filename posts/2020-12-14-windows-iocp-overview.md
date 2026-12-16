---
title: 'IOCP - 개요'
date: '2020-12-14'
category: programming
tags: ['winapi', 'cpp']
summary: 'Windows IOCP(I/O Completion Port)를 활용하기 위한 주요 함수를 정리한다.'
---

IOCP를 활용하기 위한 주요 함수들 정리


# ::CreateIoCompletionPort

IOCP를 제어하기 위한 핸들러를 생성하는 역할. CreateIoCompletionPort함수를 이용해 생성된 핸들러로 GetQueuedCompletionStatus, PostQueuedcompletionStatus 등의 함수로 CompletionQueue로 이벤트를 받아오거나 이벤트를 날릴 수 있다.

# ::GetQueuedCompletionStatus

처리할 이벤트가 발생할 때 까지 대기하는 함수. 이벤트가 발생하면 GetQueuedCompletionStatus에 의해 thread가 깨어나서 작동하게 된다.

# ::PostQueuedcompletionStatus

CreateIoCompletionPort로 생성된 핸들러에게 처리해야할 이벤트가 있음을 알린다. 해당 함수로 이벤트를 날리면 GetQueuedCompletionStatus로 대기중인 thread중에서 여유가 있는 thread가 꺠어나서 작동하게 된다.

# 네트워크 IO처리에 활용

AcceptEx, ConnectEx, WSASend, WSARecv 등의 비동기 함수에 이용된다.

# 기타 이벤트처리에 활용

네트워크IO 외에도 커스텀 이벤트를 처리할 때에도 유용하게 사용할 수 있다. 예를 들어 실시간으로 생성되는 task를 여러 thread에서 분산처리하도록 할 수 있다.
