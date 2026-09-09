export type SiteContent = { key:string; value:any };
export type Profile = {id:string; email:string; full_name:string; phone:string|null; address:string|null; city:string|null; country:string|null; role:string; status:string; must_change_password:boolean; created_at:string};
export type Grant = {id:string; user_id:string; title:string; description:string|null; amount:number; kind:string; created_at:string};
