// Refresh the readable GitHub edition from the same data as the web lab.
import { readFileSync, writeFileSync } from "node:fs";
import { LESSONS, TOPICS } from "../app/data/lessons.ts";
import { answerOrder } from "../app/lib/study.ts";
import { AI_TOPICS, LAB_CHECKS } from "../app/data/ai/topics.ts";
import { AI_CASES } from "../app/data/ai/cases.ts";
import { CONCEPTS } from "../app/data/ai/concepts.ts";
import { AI_SOURCES } from "../app/data/ai/reading.ts";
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
      link(tr("Interactive lab","进入互动实验室"),"learn")+" · "+
      "["+tr("AI companion workbook","AI 专题讲义")+"](./ai-guide."+lang+".md)",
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
        link(tr("Try it online","在线答题"),"lesson/"+l.id)+" · "+link(tr("Paired AI case","配套 AI 案例"),"ai/"+l.id)+" · "+l.destinations.map(to=>link(title(to),to)).join(" · "),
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

function aiGuide(lang) {
  const tr = (en,zh)=>lang==="zh"?zh:en;
  const details=(label,text)=>"<details>\n<summary>"+label+"</summary>\n\n"+text+"\n\n</details>";
  const contents=[
    "# "+tr("Orbital Lab · AI for organometallic chemistry","Orbital Lab · 有机金属化学 AI 专题讲义"),
    tr("[中文版](./ai-guide.zh.md)","[English edition](./ai-guide.en.md)")+" · "+
      "["+tr("Chemistry workbook","化学讲义")+"](./study-guide."+lang+".md) · "+
      link(tr("Interactive AI labs","进入 AI 专题"),"ai"),
    tr("Nine experiments pair with the nine chemistry topics. Predict what should change before trying a control. Compare against the worked checkpoint, then use the six cases in each chapter to test the limits of the method.",
      "九个实验依次对应九个化学主题。先预测改变一个输入的效果，再动手复现并展开参考结果。每章有六道配套案例，考察能否识别方法的适用范围。"),
    tr("The bonding and coverage labs use computed properties from [tmQM 2024]("+AI_SOURCES.tmqm.url+"). Other exercises use the lab’s formal counts, idealised patterns, analytic functions or synthetic data. All models run locally. See [sampling, evaluation and reproducibility](./ai-methods.md).",
      "成键与区间覆盖实验使用 [tmQM 2024]("+AI_SOURCES.tmqm.url+") 的量化计算标签。其余实验使用图谱形式计数、理想化模式、解析函数或合成数据。模型在浏览器本地运行。详见[抽样、评估与复现说明](./ai-methods.md)。"),
    "## "+tr("Contents","目录"),
    TOPICS.map((t,i)=>"- ["+number(i)+" · "+t[lang]+" × "+AI_TOPICS[t.id].method[lang]+"](#lab-"+t.id+")").join("\n"),
  ];
  for(const [i,t] of TOPICS.entries()){
    const model=AI_TOPICS[t.id],check=LAB_CHECKS[t.id];
    contents.push('<a id="lab-'+t.id+'"></a>',"## "+number(i)+" · "+t[lang]+" × "+model.method[lang],
      "**"+model.title[lang]+"**",link(tr("Try this experiment","动手实验"),"ai-lab/"+t.id)+" · "+model.origin[lang],
      protect(model.tryIt[lang]),"`"+model.formula+"`",protect(model.how[lang]),protect(model.research[lang]),
      "> **"+tr("Scope","适用范围")+"**  "+protect(model.limits[lang]),
      "**"+tr("Reproduce the result","试着复现")+"**  "+protect(check.task[lang]),
      details(tr("Expected result and reasoning","核对结果与原因"),protect(check.answer[lang])),
      "**"+tr("Key concepts","读懂这个实验")+"**",
      CONCEPTS[t.id].map(c=>"- **"+c.term[lang]+"**  "+protect(c.definition[lang])).join("\n"),
      tr("Further reading  ","延伸阅读  ")+model.readings.map(k=>"["+AI_SOURCES[k][lang]+"]("+AI_SOURCES[k].url+")").join(" · "));
    for(const [j,c] of AI_CASES.entries()){
      if(c.lesson.topic!==t.id) continue;
      const l=c.lesson;
      const order=answerOrder("ai-"+l.id,0);
      contents.push('<a id="case-'+l.id+'"></a>',"### "+number(j)+" · "+c.title[lang],
        link(tr("Chemistry","原课")+" · "+l.title[lang],"lesson/"+l.id)+" · "+link(tr("Answer online","在线答题"),"ai/"+l.id),
        protect(c.situation[lang]),"**"+protect(c.question[lang])+"**",
        order.map((v,n)=>"- **"+"ABC"[n]+"**   "+protect(c.options[v][lang])).join("\n"),
        details(tr("Answer and reasoning","展开答案与推理"),"**"+"ABC"[order.indexOf(c.answer)]+"**  "+protect(c.reason[lang])));
    }
  }
  return contents.join("\n\n")+"\n";
}

for(const lang of ["zh","en"]) for (const [name,generate] of [["study-guide",guide],["ai-guide",aiGuide]]) {
  const file = new URL("../docs/"+name+"."+lang+".md",import.meta.url);
  const body = generate(lang);
  if(process.argv.includes("--check")){
    if(readFileSync(file,"utf8").replaceAll("\r\n","\n")!==body) throw new Error("Refresh study guides with npm run docs:study");
  } else writeFileSync(file,body);
}
