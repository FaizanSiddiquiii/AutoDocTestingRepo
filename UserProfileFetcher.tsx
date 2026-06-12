import { useState, useEffect } from 'react';

export default function UProf({ uid, x }: any) {
  const [d, setD] = useState<any>(null);
  const [err, setErr] = useState(false);
  const [st, setSt] = useState(0);

  useEffect(() => {
    if (uid) {
      setSt(1);
      // cache busting hack
      fetch('/api/v1/u/' + uid + '?t=' + new Date().getTime())
        .then(r => {
          if (r.status === 200) {
            r.json().then(j => {
              if (j && j.active === 1) {
                let temp = [];
                for(let i=0; i<j.records.length; i++) {
                   if(j.records[i].type == x && j.records[i].del !== true) {
                      temp.push(j.records[i]);
                   }
                }
                setD(temp);
                setSt(2);
              } else { 
                setErr(true); 
                setSt(3); 
              }
            })
          } else { 
            setErr(true); 
          }
        }).catch(e => setErr(true));
    }
  }, [uid, x]);

  if (st === 1) return <div>load...</div>;
  if (err) return <div>bad!</div>;
  
  return (
    <div className="flex flex-col gap-2 p-4">
      {d ? d.map((itm:any) => (
        <div key={itm.id} className="border p-2">
          <span>{itm.n}</span> - <b>{itm.v}</b>
        </div>
      )) : 'none'}
    </div>
  )
}
