type CalendarTrip={id:string;title:string;destination:string;description:string;start_date:string;end_date:string};
function escapeIcs(v:string){return v.replace(/\\/g,"\\\\").replace(/\r\n|\r|\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;")}
function nextDate(d:string){const date=new Date(d+"T12:00:00Z");date.setUTCDate(date.getUTCDate()+1);return date.toISOString().slice(0,10)}
function fold(line:string){let out="",bytes=0;for(const ch of line){const n=new TextEncoder().encode(ch).length;if(bytes+n>75){out+="\r\n ";bytes=1}out+=ch;bytes+=n}return out}
export function tripCalendar(trip:CalendarTrip,now=new Date()){
 const date=(v:string)=>v.replaceAll("-","");
 const stamp=now.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
 return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Parana Tour//Viagens//PT-BR","CALSCALE:GREGORIAN","BEGIN:VEVENT","UID:"+escapeIcs(trip.id)+"@paranatour.com.br","DTSTAMP:"+stamp,"DTSTART;VALUE=DATE:"+date(trip.start_date),"DTEND;VALUE=DATE:"+date(nextDate(trip.end_date)),"SUMMARY:"+escapeIcs("Paraná Tour - "+trip.title),"LOCATION:"+escapeIcs(trip.destination),"DESCRIPTION:"+escapeIcs(trip.description+"\nConfirme sua participação com a equipe. Este lembrete não é uma reserva."),"END:VEVENT","END:VCALENDAR"].map(fold).join("\r\n")+"\r\n";
}
