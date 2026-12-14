import { decodeTicket } from '../utils/ticketCodec';
import { mountTicket } from './mountTicket';

const token = new URLSearchParams(location.search).get('l');
const ticket = decodeTicket(token);
const view = ticket?.group ?? (token === null ? 'missing' : 'invalid');
const template = document.getElementById(view) as HTMLTemplateElement;
const root = document.getElementById('ticketMount')!;
root.replaceChildren(template.content.cloneNode(true));
if (ticket) {
  document.title = `Wichtel-Los (${ticket.label}) · Weihnachtsfeier`;
  mountTicket(root, ticket);
}
