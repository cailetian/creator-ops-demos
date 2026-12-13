// Pure workflow demo. Accepts fictional markers only, never real authorization codes.
// "verified" and "matched" are manual checks supplied by the demo, not API results.
function assessAdCode({platform,post,scope=false,message="",matched=false,verified=false,until="",today,issue=""}){
 const tt=platform==="tiktok";
 const name=tt?"TikTok Spark Ads":"Instagram Partnership Ads";
 const finish=(state,next,extra={})=>({state,next,...extra});
 const validDay=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
 if(!["instagram","tiktok"].includes(platform)||!/^POST-[A-Z]$/.test(post))return finish("incomplete","先确认平台与合作帖。");
 if(!scope)return finish("hold","尚未确认付费推广范围。先确认品牌、帖子、使用权和期限，不发起索码。");
 if(issue==="revoked")return finish("revoked","达人已撤销许可，停止使用并通知投放负责人。");
 if(issue==="missing")return finish("troubleshoot",tt?
 "请达人确认打开的是本次合作视频的广告设置，检查是否可开启视频授权。仍无入口则交由平台支持核实。":
 "先核对本条 Reel 的合作广告入口，再对照另一条 Reel。若均无入口，请达人核查账号资格；仅一条异常时核查该内容的适用性。");
 if(!validDay(today)||until&&!validDay(until))return finish("review","核对授权到期日。");
 if(until&&until<today)return finish("expired","授权已到期，暂停使用。需要续期时重新征得同意。");
 if(!message.trim())return finish("request",tt?
 "请达人打开约定视频的广告设置，按约定选择授权期限，生成并通过合作渠道回传视频码。":
 "请达人在约定的 Reel 中检查合作广告权限，向指定品牌提供该帖的合作广告码。",{
 draft:"For "+post+", could you share the "+name+" code through our agreed private channel and confirm the authorization period?"
 });
 const markers=message.match(/\[DEMO-(IG|TT)-[A-Z]\]/g)||[];
 if(markers.length!==1||markers[0]!=="[DEMO-"+(tt?"TT":"IG")+"-"+post.slice(-1)+"]"||!matched)
  return finish("review","回传内容与指定平台或帖子尚未匹配。请人工核对达人、原帖和授权范围。");
 if(!until)return finish("dates","尚缺授权期限。请先核对约定日期。");
 if(!verified)return finish("pending","已收到模拟码。需要在平台核验对应的账号、素材、使用权限及有效期。");
 return finish("checked","模拟核验完成，授权记录可交接。不会创建或启动广告。",{platform,post,until});
}
if(typeof module!=="undefined")module.exports={assessAdCode};
