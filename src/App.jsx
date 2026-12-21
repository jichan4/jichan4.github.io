import { createSignal, Show, onCleanup } from "solid-js";
import Network from "./Network.jsx";

export default function App() {
  const [skillFilter, setSkillFilter] = createSignal("all");
  const [projectFilter, setProjectFilter] = createSignal("all");

  const [dark,setDark]=createSignal(true);
  const [motion,setMotion]=createSignal(true);
  let disposed=false, cleanup=()=>{};
  onCleanup(()=>{disposed=true;cleanup()});
  queueMicrotask(()=>{
    if(disposed)return;
    const media=matchMedia("(prefers-reduced-motion: reduce)");
    setMotion(!media.matches);
    const sync=()=>setMotion(!media.matches);
    media.addEventListener("change",sync);
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("revealed");observer.unobserve(e.target)}}),{threshold:0.08});
    document.querySelectorAll(".ui-section").forEach(el=>{el.classList.add("reveal");observer.observe(el)});
    cleanup=()=>{observer.disconnect();media.removeEventListener("change",sync)};
  });
  return (
    <div class={["portfolio", {light:!dark(),still:!motion()}]}>

  <a class="ui-skip" href="#main">본문 바로가기</a>
  <header class="ui-header">
    <div class="ui-shell ui-header-row">
      <a class="ui-brand" href="#top"><span class="ui-mark" aria-hidden="true">JC</span>강지찬</a>
      <nav class="ui-nav" aria-label="주요 메뉴">
        <a href="#about">소개</a>
        <a href="#skills">기술 스택</a>
        <a href="#projects">프로젝트</a>
        <a href="#contact">연락처</a>
      <button class="mode" type="button" aria-pressed={dark()} onClick={()=>setDark(v=>!v())}>{dark()?"☀ 라이트":"☾ 다크"}</button><button class="mode" type="button" aria-pressed={motion()} onClick={()=>setMotion(v=>!v())}>{motion()?"Ⅱ 모션 정지":"▷ 모션 시작"}</button></nav>
    </div>
  </header>

  <main class="ui-shell" id="main" tabIndex="-1">
    <section class="ui-hero" aria-labelledby="intro-title">
      <div>
        <p class="ui-role">AWS CLOUD · DEVOPS · INFRASTRUCTURE</p>
        <h1 id="intro-title">안정적인 서비스를<br />설계하는 <span class="ui-accent">엔지니어</span>를<br />목표로 합니다.</h1>
        <p class="ui-intro">안녕하세요, 강지찬입니다. 클라우드 엔지니어링 부트캠프에서 웹 개발부터 인프라 설계와 운영 자동화까지 공부하고 있습니다. 서비스가 어떻게 동작하고, 장애가 났을 때 어떻게 대응할지 고민합니다.</p>
        <div class="ui-actions">
          <a class="z-button z-button-primary ui-button ui-button-primary" href="#projects">프로젝트 보기 <span aria-hidden="true">↓</span></a>
          <a class="z-button z-button-default ui-button ui-button-secondary" href="https://github.com/jichan4">GitHub 프로필 <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div class="hero-visual"><Network motion={motion()} /><div class="visual-label"><span class="pulse-dot"/> INTERACTIVE NETWORK / 3D CONCEPT</div></div>
      <figure class="z-card ui-card ui-flow-card" aria-labelledby="flow-title">
        <div class="ui-flow-head">
          <strong id="flow-title">AWS 고가용성 설계 실습</strong>
          <p>Multi-AZ 웹 서비스 구성 · 개념도</p>
        </div>
        <div class="ui-flow" aria-hidden="true">
          <div class="ui-node ui-node-user">사용자<small>HTTPS</small></div>
          <div class="ui-connector">↓</div>
          <div class="ui-vpc">
            <p class="ui-vpc-label">VPC · 서울 리전</p>
            <div class="ui-node ui-node-alb">ALB<small>트래픽 분산</small></div>
            <div class="ui-connector">↓</div>
            <div class="ui-az-grid">
              <div class="ui-az">
                <p>Availability Zone A</p>
                <div class="ui-node">EC2 A<small>웹 서버</small></div>
              </div>
              <div class="ui-az">
                <p>Availability Zone B</p>
                <div class="ui-node">EC2 B<small>웹 서버</small></div>
              </div>
            </div>
            <span class="ui-request-label">두 웹 서버 모두 주 DB로 연결</span>
            <div class="ui-connector">↓</div>
            <div class="ui-db-flow">
              <div class="ui-node ui-db">RDS Primary<small>AZ A · 주 DB</small></div>
              <span class="ui-db-replication">동기 복제<br />→</span>
              <div class="ui-node ui-db">RDS Standby<small>AZ B · 대기 DB</small></div>
            </div>
          </div>
        </div>
        <figcaption class="ui-flow-caption">ALB가 두 AZ의 웹 서버로 요청을 분산하고, 두 서버는 주 DB에 연결합니다. 대기 DB는 동기 복제 및 장애 조치용입니다. <a href="https://github.com/jichan4/261207_arch/blob/main/docs/design.md">상세 설계 보기</a></figcaption>
      </figure>
    </section>

    <section class="ui-section" id="about" aria-labelledby="about-title">
      <div class="ui-section-heading">
        <h2 id="about-title">저는 이런 엔지니어를 지향합니다.</h2>
        <p>기술 선택의 이유를 이해하고, 구성 요소 간의 관계와 장애 시 영향을 설명할 수 있는 주니어 엔지니어로 성장하고자 합니다.</p>
      </div>
      <div class="ui-about-grid">
        <article>
          <h3>기본기부터 쌓기</h3>
          <p>Linux, 네트워크, 웹 애플리케이션의 동작 원리를 기반으로 클라우드 서비스를 이해합니다.</p>
        </article>
        <article>
          <h3>구성의 이유 이해하기</h3>
          <p>가용성, 보안, 비용 사이의 트레이드오프를 비교하고 필요한 인프라를 선택하는 연습을 합니다.</p>
        </article>
        <article>
          <h3>재현 가능한 작업 지향하기</h3>
          <p>형상 관리와 문서화, 자동화의 중요성을 배우며 팀에서 공유할 수 있는 작업 방식을 익히고 있습니다.</p>
        </article>
      </div>
    </section>

    <section class="ui-section" id="skills" aria-labelledby="skills-title">
      <div class="ui-section-heading">
        <h2 id="skills-title">기술 스택</h2>
        <p>부트캠프와 개인 실습에서 학습하고 있는 기술입니다. 실무 숙련도를 과장하지 않고, 기본 동작과 선택 기준을 익히는 데 집중하고 있습니다.</p>
      </div>
      <div class="ui-filters" role="group" aria-label="기술 분류 필터">
<button type="button" class={skillFilter() === "all" ? "ui-filter-button is-active" : "ui-filter-button"} aria-pressed={skillFilter() === "all"} onClick={() => setSkillFilter("all")}> 전체</button>
<button type="button" class={skillFilter() === "cloud" ? "ui-filter-button is-active" : "ui-filter-button"} aria-pressed={skillFilter() === "cloud"} onClick={() => setSkillFilter("cloud")}> 클라우드</button>
<button type="button" class={skillFilter() === "devops" ? "ui-filter-button is-active" : "ui-filter-button"} aria-pressed={skillFilter() === "devops"} onClick={() => setSkillFilter("devops")}> DevOps</button>
<button type="button" class={skillFilter() === "backend" ? "ui-filter-button is-active" : "ui-filter-button"} aria-pressed={skillFilter() === "backend"} onClick={() => setSkillFilter("backend")}> 백엔드</button>
</div>
<div class="ui-skills-grid" aria-live="polite">
        <Show when={skillFilter() === "all" || skillFilter() === "cloud"}>
<article class="z-card ui-card ui-card-content ui-skill">
          <p class="ui-skill-kicker">클라우드 인프라</p>
          <span class="skill-icon" aria-hidden="true">☁</span><h3>AWS &amp; Network</h3>
          <p>서비스 배치, 트래픽 흐름, 다중 AZ 설계와 접근 제어의 원리를 학습합니다.</p>
          <ul class="ui-tags" aria-label="클라우드 학습 기술">
            <li class="z-badge ui-tag">EC2</li><li class="z-badge ui-tag">VPC</li><li class="z-badge ui-tag">ALB</li><li class="z-badge ui-tag">RDS</li><li class="z-badge ui-tag">S3</li><li class="z-badge ui-tag">IAM</li>
          </ul>
        </article>
</Show>
        <Show when={skillFilter() === "all" || skillFilter() === "devops"}>
<article class="z-card ui-card ui-card-content ui-skill">
          <p class="ui-skill-kicker">배포 및 운영</p>
          <span class="skill-icon" aria-hidden="true">⌘</span><h3>Linux &amp; DevOps</h3>
          <p>Linux 환경과 컨테이너를 다루고, 변경 사항을 일관되게 배포하는 방법을 익힙니다.</p>
          <ul class="ui-tags" aria-label="DevOps 학습 기술">
            <li class="z-badge ui-tag">Linux</li><li class="z-badge ui-tag">Docker</li><li class="z-badge ui-tag">Git</li><li class="z-badge ui-tag">GitHub</li><li class="z-badge ui-tag">CI/CD 기초</li>
          </ul>
        </article>
</Show>
        <Show when={skillFilter() === "all" || skillFilter() === "backend"}>
<article class="z-card ui-card ui-card-content ui-skill">
          <p class="ui-skill-kicker">애플리케이션</p>
          <span class="skill-icon" aria-hidden="true">▤</span><h3>Backend &amp; Database</h3>
          <p>애플리케이션과 데이터베이스가 연결되는 구조를 이해하고 웹 서비스 개발을 연습합니다.</p>
          <ul class="ui-tags" aria-label="백엔드 학습 기술">
            <li class="z-badge ui-tag">Java</li><li class="z-badge ui-tag">Spring Boot</li><li class="z-badge ui-tag">MySQL</li><li class="z-badge ui-tag">REST API</li>
          </ul>
        </article>
</Show>
      </div>
    </section>

    <section class="ui-section" id="projects" aria-labelledby="projects-title">
      <div class="ui-section-heading">
        <h2 id="projects-title">프로젝트 및 실습</h2>
        <p>문제의 조건을 파악하고, 설계와 구현 과정에서 배운 내용을 기록합니다.</p>
      </div>
      <div class="ui-filters" role="group" aria-label="프로젝트 분류 필터">
<button type="button" class={projectFilter() === "all" ? "ui-filter-button is-active" : "ui-filter-button"} aria-pressed={projectFilter() === "all"} onClick={() => setProjectFilter("all")}> 전체</button>
<button type="button" class={projectFilter() === "aws" ? "ui-filter-button is-active" : "ui-filter-button"} aria-pressed={projectFilter() === "aws"} onClick={() => setProjectFilter("aws")}> AWS 아키텍처</button>
<button type="button" class={projectFilter() === "web" ? "ui-filter-button is-active" : "ui-filter-button"} aria-pressed={projectFilter() === "web"} onClick={() => setProjectFilter("web")}> 웹 실습</button>
</div>
<div class="ui-project-grid" aria-live="polite">
        <Show when={projectFilter() === "all" || projectFilter() === "aws"}>
<article class="z-card ui-card ui-card-content ui-project">
          <img class="project-art" src="/images/cloud.svg" alt="서버와 네트워크를 표현한 개념 일러스트" loading="lazy"/><p class="ui-project-type">AWS · 설계 문서</p>
          <h3>쇼핑몰 주문 서비스의 단계별 AWS 아키텍처</h3>
          <p>사용자 규모가 달라지는 상황을 가정해 단일 서버 구성과 다중 AZ 구성을 비교한 클라우드 설계 실습입니다.</p>
          <ul class="ui-project-list">
            <li>EC2와 RDS의 단일 장애점, 병목 및 비용 비교</li>
            <li>ALB와 Multi-AZ를 통한 웹·DB 계층 가용성 설계</li>
            <li>서브넷, 보안 그룹 및 장애 조치 고려</li>
            <li>Mermaid와 draw.io를 활용한 아키텍처 문서화</li>
          </ul>
          <div class="ui-project-links">
            <a class="ui-text-link" href="https://github.com/jichan4/261207_arch">GitHub 저장소 <span aria-hidden="true">↗</span></a>
            <a class="ui-text-link" href="https://github.com/jichan4/261207_arch/blob/main/docs/architecture.md">아키텍처 문서 <span aria-hidden="true">↗</span></a>
          </div>
        </article>
</Show>
        <Show when={projectFilter() === "all" || projectFilter() === "web"}>
<article class="z-card ui-card ui-card-content ui-project">
          <img class="project-art" src="/images/web.svg" alt="웹 인터페이스를 표현한 개념 일러스트" loading="lazy"/><p class="ui-project-type">GitHub Pages · 웹 실습</p>
          <h3>개인 소개 페이지</h3>
          <p>GitHub Pages를 이용해 학습과 실습을 소개하는 정적 웹 페이지를 구성했습니다. 반응형 화면, 웹 접근성 및 가볍게 배포할 수 있는 구조를 고려했습니다.</p>
          <ul class="ui-tags" aria-label="소개 웹 페이지 기술">
            <li class="z-badge ui-tag">HTML</li><li class="z-badge ui-tag">CSS</li><li class="z-badge ui-tag">0build</li>
          </ul>
          <div class="ui-project-links">
            <a class="ui-text-link" href="https://github.com/jichan4/jichan4.github.io">소스코드 보기 <span aria-hidden="true">↗</span></a>
          </div>
        </article>
</Show>
      </div>
    </section>

    <section class="ui-section ui-contact" id="contact" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">함께 성장할 기회를 찾고 있습니다.</h2>
        <p>AWS 클라우드, DevOps 및 인프라 엔지니어 직무를 준비하고 있습니다.</p>
      </div>
      <a class="z-button z-button-primary ui-button ui-button-primary" href="https://github.com/jichan4">GitHub에서 만나기 <span aria-hidden="true">↗</span></a>
    </section>
  </main>
  <footer class="ui-footer">
    <div class="ui-shell">
      <p>© 2026 강지찬</p>
      <a href="#top">맨 위로 올라가기 <span aria-hidden="true">↑</span></a>
    </div>
  </footer>

    </div>
  );
}
