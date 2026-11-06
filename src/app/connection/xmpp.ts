import { Service } from '@angular/core';
import { client, xml } from '@xmpp/client';

interface XmppCredentials {
    jid: string;
    password: string;
    service: string;
}

@Service()
export class Xmpp {
    private xmpp: ReturnType<typeof client> | null = null;

    async connect(credentials: XmppCredentials) {
    }
}
