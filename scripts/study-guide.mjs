// Refresh the readable GitHub edition from the same data as the web lab.
import { readFileSync, writeFileSync } from "node:fs";
import { LESSONS, TOPICS } from "../app/data/lessons.ts";
import { answerOrder } from "../app/lib/study.ts";
import { SOURCES } from "../app/data/sources.ts";
import { QUIZ_QUESTIONS } from "../app/data/countingQuiz.ts";
import { EXPERIMENTS } from "../app/data/experiments.ts";
import { COMPLEXES } from "../app/data/complexes.ts";
import { CATALYTIC_CYCLES } from "../app/data/cycles.ts";
import { REACTIONS } from "../app/data/reactions.ts";

const site = "https://felixjiashengfu.github.io/orbital-lab-organometallic/";
const number = i => String(i + 1).padStart(2,"0");
const protect = s => s.replaceAll("*","\\*");
const link = (label, dest) => `[${label.replaceAll("[","\\[").replaceAll("]","\\]")}](${site}#${dest})`;

function guide(lang) {
  const tr = (en, zh) => lang === "zh" ? zh : en;
  const title = id => {
    const [kind,key] = id.split("/");
    if (kind === "counting") return tr("Counting sandbox", "电子计数沙盒");
    if (kind === "orbitals") return tr("Orbitals and IR","轨道与红外");
    const item = { complex:COMPLEXES, reaction:REACTIONS, cycle:CATALYTIC_CYCLES, experiment:EXPERIMENTS }[kind]
      .find(x=>x.id===key);
    return item.name[lang];
  };
  const contents = [
    "# " + tr("Orbital Lab · Organometallic chemistry workbook", "Orbital Lab · 有机金属与配位化学学习讲义"),
    tr("[中文版](./study-guide.zh.md)", "[English edition](./study-guide.en.md)") + " · " +
      link(tr("Interactive lab","进入互动实验室"),"learn"),
    tr("Each worked problem ends with a question. Decide on an answer before opening the explanation. Links under each lesson open the relevant structures, experiments and mechanisms.",
       "先读推导，再独立回答每节末尾的问题，最后展开解析。每节均可直接打开相关三维结构、实验或机理动画。"),
    tr("Counts are formal and usually local to one metal. Diagrams describe idealised geometries. Spectral values depend on conditions. Model energies and peak shapes are illustrative.",
       "电子计数为形式记账，通常按单个金属中心计算。图示几何经过理想化，实测谱值随条件而变。模型能量与模拟峰形用于解释趋势。"),
    "## " + tr("Contents", "目录"),
    TOPICS.map((t,i)=>`- [${number(i)} · ${t[lang]}](#topic-${t.id})`).join("\n")
      + "\n- [10 · " + tr("Electron counting practice", "电子计数专项练习") + "](#practice)",
    "## " + tr("Open an experiment", "直接进入实验"),
    EXPERIMENTS.map(x=>link(x.name[lang],"experiment/"+x.id)).join(" · "),
  ];
  for(const [i,t] of TOPICS.entries()) {
    contents.push(`<a id="topic-${t.id}"></a>`,`## ${number(i)} · ${t[lang]}`);
    for(const [j,l] of LESSONS.entries()){
      if(l.topic!==t.id) continue;
      const order=answerOrder(l.id,0);
      const options=order.map((v,n)=>"- **"+"ABC"[n]+"**   "+protect(l.choices[v][lang])).join("\n");
      contents.push(
        `### ${number(j)} · ${l.title[lang]}`,
        "`"+l.formula+"`",
        protect(l.principle[lang]), protect(l.worked[lang]),
        "> **"+tr("Watch for","易错点")+"**  "+protect(l.pitfall[lang]),
        "**"+protect(l.prompt[lang])+"**", options,
        "<details>\n<summary>"+tr("Answer and reasoning","展开答案与推理")+"</summary>\n\n**"+
          "ABC"[order.indexOf(l.answer)]+"**  "+protect(l.explanation[lang])+"\n\n</details>",
        link(tr("Try it online","在线答题"),"lesson/"+l.id)+" · "+l.destinations.map(to=>link(title(to),to)).join(" · "),
        tr("Further reading  ","延伸阅读  ")+l.sources.map(k=>
          `[${SOURCES[k][lang]}](${SOURCES[k].url})`).join(" · "),
      );
    }
  }
  contents.push('<a id="practice"></a>',"## 10 · "+tr("Electron counting practice","电子计数专项练习"),
    tr("Find the valence electron count at each indicated metal. Check your arithmetic with both the ionic and neutral methods.",
       "求出指定金属中心的价电子数，用离子法和中性法各验算一次。"),
    link(tr("Counting sandbox", "电子计数沙盒"),"counting"));
  for (const [i,q] of QUIZ_QUESTIONS.entries()) {
    contents.push("### "+number(i)+" · "+q.name[lang],
      "`"+q.formula+"`　"+q.choices.map(n=>n+"e").join(" · "),
      "<details>\n<summary>"+tr("Hint","提示")+"</summary>\n\n"+protect(q.hint[lang])+"\n\n</details>",
      "<details>\n<summary>"+tr("Solution","答案与解析")+"</summary>\n\n**"+q.correctVec+"e**  "+protect(q.explanation[lang])+"\n\n</details>");
  }
  return contents.join("\n\n")+"\n";
}

for(const lang of ["zh","en"]) {
  const file = new URL("../docs/study-guide."+lang+".md",import.meta.url);
  const body = guide(lang);
  if(process.argv.includes("--check")){
    if(readFileSync(file,"utf8").replaceAll("\r\n","\n")!==body) throw new Error("Refresh study guides with npm run docs:study");
  } else writeFileSync(file,body);
}
