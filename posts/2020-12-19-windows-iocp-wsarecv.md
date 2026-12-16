---
title: 'IOCP - ::WSARecv'
date: '2020-12-19'
category: programming
tags: ['winapi', 'cpp']
summary: 'IOCP 서버에서 쓰는 ::WSARecv의 기본 사용법을 정리한다.'
---

`::WSARecv`의 기본적인 사용법 정리


# ::WSARecv

비동기로 데이터를 받기위해 사용하는 함수. 미리 호출한 후에 나중에 버퍼에 데이터가 모두 전송되면 `GetQueuedCompletionStatus`를 통해 이벤트를 통보 받는다. 함숭에 대한 자세한 설명은 [공식문서](https://docs.microsoft.com/en-us/windows/win32/api/winsock2/nf-winsock2-wsarecv)에서 확인

## ::WSARecv 호출

```cpp
// 설명을 위해 socket을 전역으로 설정
SOCKET socket;

// 설명을 위해 recv처리를 위한 OVERLAPPED구조체를 전역으로 설정
// 실전에서는 멤버변수 등으로 들고 있다가 처리한다
WSAOVERLAPPED recvOp;

// 설명을 위해 전역 버퍼로 설정
// 실전에서는 멤버변수 등으로 들고 있다가 처리한다
char recvBuffer[1024]{ 0, };

void PerformWSARecv
{
    // 데이터를 받을 버퍼의 포인터와 크기를 WSABUF구조체에 전달
    // 설명을 위해 len을 상수값으로 했지만,
    // 실전에서는 직접 관리하는 버퍼클래스를 만들어 남은 버퍼의 크기를 구해야 한다
    WSABUF wsaBuffer;
    buffer.buf = recvBuffer;
    buffer.len = 1024;

    DWORD bufferCount = 1;

    DWORD flags = 0;
    if (::WSARecv(socket, &wsaBuffer, bufferCount,
        NULL, &flags, &recvOp, NULL) == SOCKET_ERROR)
    {
        int error = ::WSAGetLastError();
        if (error != WSA_IO_PENDING)
            std::cerr << "WSARecv error occurred : " << error << std::endl;
    }
}
```

`::WSARecv`함수의 2번째 인자로 데이터를 버퍼의 포인터, 3번째로 받을 버퍼의 개수를 보내면 된다. 이를 위해해 WSABUF 구조체를 생성한 후에 버퍼의 위치와 받을 수 있는 크기를 지정하면 된다.

실전에서는 버퍼를 관리하는 클래스를 따로 작성하여 받을 수 있는 크기등을 계산해서 넘기게 된다. 해당 버퍼를 만드는 방법은 나중에 따로 정리.

`::WSARecv`함수의 6번째 인자로 `WSAOVERLAPPED`포인터를 넘겨줘야한다. `::WSARecv`를 처리하기 위한 이벤트라고 생각하면 편한다.

`::WSARecv`가 실패하는 경우에도 처리를 해야한다. 결과가 `WSA_IO_PENDING`이 아니라면 에러로 간주하면 된다. 에러코드에 대한 자세한 내용은 [공식문서](https://docs.microsoft.com/en-us/windows/win32/winsock/windows-sockets-error-codes-2)에서 확인

`::WSARecv`가 성공하면 데이터를 받을 준비가 완료된 상태이다. **바로 데이터를 받는 것이 아니다.** WSABUF로 전달한 버퍼에 데이터가 모두 채워지면 `::GetQueuedCompletionStatus`를 통해서 IO처리가 완료 됐음을 통보 받을 수 있다.

```cpp
HANDLE completionHandle;
WSAOVERLAPPED recvOp;
char recvBuffer[1024]{ 0, };

// thread에 의해 실행되는 코드
void RunThread(const int32_t len, LPOVERLAPPED completeOp)
{
    // thread를 종료시키는 추가 작업이 필요하지만,
    // 이해를 위해 무한루프로 작업
    while (true)
    {
        DWORD len = 0;
        ULONG_PTR key = 0;
        LPOVERLAPPED completeOp = 0;

        BOOL result = ::GetQueuedCompletionStatus(completionHandle,
            &len, &key, &completeOp, INFINITE);
        if (result == false)
            break;

        // ::WSARecv의 6번째 인자로 넘긴 recvOp의 포인터와
        // 이벤트가 발생한 포인터와 같으면 recv가 완료된 것
        if (&recvOp == completeOp)
            OnRecv(len);
        // ...
    }
}

void OnRecv(const int32_t len)
{
    if (len == 0)
    {
        // 받은 크기가 0이라면 소켓이 끊어지거나 문제 발생한 것
        // 처리할 수 있는 것이 없으므로 중지시키자
    }

    // 이미 ::WSARecv로 넘긴 버퍼에 데이터가 채워진 상태이다
    // 해당 버퍼를 읽어서 원하는 처리를 하면 된다

    // [lukas][temp] : 임시로 패킷 읽기 처리
    char* copiedBuffer = new char[len];
    ::memset(copiedBuffer, 0, sizeof(len));
    ::memcpy(copiedBuffer, recvBuffer, len);

    std::cout << copiedBuffer << std::endl;

    // 사용한 버퍼는 정리하자.
    // 실전에서는 데이터를 읽어올 위치를 옮기는 등의 다양한 작업을 한다.
    ::memset(recvBuffer, 0, 1024);

    // 다시 ::WSARecv를 호출해서 데이터를 받을 수 있는 상태로 만들어주자
    PerformRecv();
}
```
