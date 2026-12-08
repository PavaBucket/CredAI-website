<script setup lang="ts">
import { onBeforeUnmount, onMounted } from "vue";

const audiences = ["Fintechs de crédito", "SCDs", "FIDCs", "Securitizadoras", "Financeiras", "Correspondentes"] as const;

let previousTitle = "";
onMounted(() => {
  previousTitle = document.title;
  document.title = "Programa piloto | CredAI";
});
onBeforeUnmount(() => {
  document.title = previousTitle;
});
const pilotSteps = [
  {
    title: "Crie sua conta",
    text: "Uma conversa rápida para entender sua operação e liberar o acesso ao ambiente da CredAI."
  },
  {
    title: "Monte sua política na tela",
    text: "No editor visual, sem código, sua política fica pronta em minutos, com versão e hash a cada publicação."
  },
  {
    title: "Rode propostas reais",
    text: "Pela tela ou pela API. Cada decisão mostra a regra que aprovou, recusou ou mandou para a mesa."
  },
  {
    title: "Decida com números",
    text: "Você vê aprovação, recusas e custo por proposta. E ainda pode conectar sua carteira para ter a esteira completa."
  }
] as const;
</script>

<template>
  <main id="top" class="credai-page-content pilot-page">
    <section class="credai-hero pilot-hero" aria-labelledby="pilot-title">
      <div class="credai-container pilot-hero-inner">
        <div class="pilot-hero-copy reveal">
          <p class="eyebrow">Programa piloto</p>
          <h1 id="pilot-title" class="pilot-hero-title">
            Teste o motor de crédito da CredAI <span class="credai-hero-emphasis">sem pagar licença</span>
          </h1>
          <p class="credai-hero-text">
            30 dias com a sua política rodando em produção, renováveis por mais 30. Você paga só as consultas de bureau
            que fizer, a preço de tabela.
          </p>
          <div class="pilot-hero-actions">
            <button class="credai-button" type="button" data-open-modal data-context="credai-piloto">
              <span>Quero participar</span><svg aria-hidden="true"><use href="#icon-arrow"></use></svg>
            </button>
            <a class="pilot-link" href="#como-funciona-piloto">Como funciona</a>
          </div>
        </div>

        <ul class="pilot-terms reveal" aria-label="Condições do piloto">
          <li><strong>30 + 30 dias</strong><span>sem licença</span></li>
          <li><strong>Bureaus</strong><span>a preço de tabela, só o que consultar</span></li>
          <li><strong>Minutos</strong><span>para montar sua política na tela</span></li>
          <li><strong>Bônus</strong><span>diagnóstico das suas recusas</span></li>
        </ul>
      </div>
    </section>

    <section class="credai-section credai-flow-section" id="como-funciona-piloto" aria-labelledby="pilot-flow-title">
      <div class="credai-container">
        <div class="credai-section-head reveal">
          <p class="eyebrow">Como funciona</p>
          <h2 id="pilot-flow-title">Da política à decisão em produção, sem projeto longo</h2>
          <p>Você não precisa trocar sua esteira nem montar um time de desenvolvimento para começar.</p>
        </div>

        <div class="credai-step-grid">
          <article v-for="(step, index) in pilotSteps" :key="step.title" class="credai-step reveal">
            <div class="credai-step-title">
              <span class="credai-step-number">{{ String(index + 1).padStart(2, "0") }}</span>
              <h3>{{ step.title }}</h3>
            </div>
            <p>{{ step.text }}</p>
          </article>
        </div>

        <aside class="pilot-bonus pilot-option reveal" aria-labelledby="pilot-option-title">
          <h3 id="pilot-option-title">Política com alta complexidade?</h3>
          <p>
            Mande sua planilha ou documento e a equipe da CredAI monta a política para você em menos de 2 dias úteis.
          </p>
        </aside>
      </div>
    </section>

    <section class="credai-section credai-product-section" aria-labelledby="pilot-included-title">
      <div class="credai-container">
        <div class="credai-section-head reveal">
          <p class="eyebrow">O que entra no piloto</p>
          <h2 id="pilot-included-title">O motor completo, não uma demonstração</h2>
        </div>

        <div class="credai-card-grid">
          <article class="credai-card reveal">
            <div class="credai-card-title">
              <svg aria-hidden="true"><use href="#icon-cog"></use></svg>
              <h3>Política sem código</h3>
            </div>
            <p>Editor visual de regras, teste sem custo antes de publicar e histórico de cada versão.</p>
          </article>
          <article class="credai-card reveal">
            <div class="credai-card-title">
              <svg aria-hidden="true"><use href="#icon-layers"></use></svg>
              <h3>Bureaus integrados</h3>
            </div>
            <p>Consultas de CPF e CNPJ em pacotes, com o custo de cada consulta visível na proposta.</p>
          </article>
          <article class="credai-card reveal">
            <div class="credai-card-title">
              <svg aria-hidden="true"><use href="#icon-shield"></use></svg>
              <h3>Decisão rastreável</h3>
            </div>
            <p>Trilha de regras em cada proposta, pronta para comitê, auditoria e regulador.</p>
          </article>
        </div>

        <aside class="pilot-bonus reveal" aria-labelledby="pilot-bonus-title">
          <h3 id="pilot-bonus-title">Bônus: diagnóstico de recusas</h3>
          <p>
            No fim do piloto devolvemos um relatório com quantas das suas recusas eram evitáveis e qual regra causou cada
            uma.
          </p>
        </aside>
      </div>
    </section>

    <section class="credai-section pilot-audience" id="para-quem-piloto" aria-labelledby="pilot-audience-title">
      <div class="credai-container pilot-audience-inner">
        <div class="credai-section-head reveal">
          <p class="eyebrow">Para quem</p>
          <h2 id="pilot-audience-title">Operações de crédito que querem sair da planilha</h2>
          <p>Dá para começar já, sem esperar turma: cada operação passa por uma conversa rápida antes de entrar.</p>
        </div>
        <ul class="pilot-audience-list reveal" aria-label="Operações atendidas no piloto">
          <li v-for="audience in audiences" :key="audience">{{ audience }}</li>
        </ul>
      </div>
    </section>

    <section class="credai-section" id="faq" aria-labelledby="pilot-faq-title">
      <div class="credai-container credai-faq-layout">
        <div class="credai-section-head reveal">
          <p class="eyebrow">FAQ</p>
          <h2 id="pilot-faq-title">Perguntas sobre o piloto</h2>
        </div>

        <div class="credai-faq reveal">
          <details open>
            <summary>
              <span>O que eu pago durante o piloto?</span>
              <svg aria-hidden="true"><use href="#icon-chevron"></use></svg>
            </summary>
            <p>Só as consultas de bureau que você fizer, a preço de tabela. Não há licença nos 30 dias nem na renovação.</p>
          </details>
          <details>
            <summary>
              <span>Como funciona a renovação?</span>
              <svg aria-hidden="true"><use href="#icon-chevron"></use></svg>
            </summary>
            <p>Se a sua operação estiver usando o motor no fim dos primeiros 30 dias, o piloto pode ser renovado por mais 30.</p>
          </details>
          <details>
            <summary>
              <span>Preciso trocar minha esteira atual?</span>
              <svg aria-hidden="true"><use href="#icon-chevron"></use></svg>
            </summary>
            <p>Não. O motor recebe propostas pela tela ou pela API e convive com a sua operação atual.</p>
          </details>
          <details>
            <summary>
              <span>O que acontece no fim do piloto?</span>
              <svg aria-hidden="true"><use href="#icon-chevron"></use></svg>
            </summary>
            <p>Você recebe o diagnóstico de recusas e decide se segue com um plano da CredAI. Sem multa e sem compromisso.</p>
          </details>
        </div>
      </div>
    </section>

    <section class="credai-section pilot-cta" aria-labelledby="pilot-cta-title">
      <div class="credai-container pilot-cta-inner reveal">
        <h2 id="pilot-cta-title">Coloque sua política no ar em minutos, não em dias</h2>
        <button class="credai-button" type="button" data-open-modal data-context="credai-piloto">
          <span>Quero participar do piloto</span><svg aria-hidden="true"><use href="#icon-arrow"></use></svg>
        </button>
      </div>
    </section>
  </main>
</template>

<style scoped>
.pilot-hero { min-height: auto; padding: 148px 0 72px; }
.pilot-hero-inner { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr); align-items: center; gap: 48px; }
.pilot-hero-title { margin: 0; font: 500 3.6rem/1.2 var(--display); color: var(--credai-ink); }
.pilot-hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 24px; margin-top: 32px; }
.pilot-link { color: var(--credai-ink); font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
.pilot-terms { display: grid; margin: 0; padding: 0; list-style: none; border: 1px solid var(--credai-line); border-radius: 16px; box-shadow: 0 16px 38px rgba(95, 76, 15, .06); }
.pilot-terms li { display: grid; gap: 4px; padding: 18px 22px; }
.pilot-terms li + li { border-top: 1px solid var(--credai-line); }
.pilot-terms strong { font-size: 1.15rem; font-weight: 600; }
.pilot-terms span { color: var(--credai-muted); }
.pilot-bonus { margin-top: 32px; padding: 24px 28px; border-left: 5px solid var(--credai-yellow); border-radius: 8px; background: #fffbea; }
.pilot-bonus h3 { margin: 0 0 8px; color: var(--credai-ink); font-size: 1.15rem; }
.pilot-bonus p { margin: 0; color: var(--credai-muted); line-height: 1.6; }
.pilot-audience { min-height: 0; }
.pilot-audience-inner { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; gap: 48px; }
.pilot-audience-list { display: flex; flex-wrap: wrap; gap: 12px; margin: 0; padding: 0; list-style: none; }
.pilot-audience-list li { padding: 10px 18px; border: 1px solid var(--credai-line); border-radius: 999px; font-weight: 600; }
.pilot-cta { min-height: 0; padding: 72px 0; background: #0d3447; }
.pilot-cta-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px; }
.pilot-cta h2 { margin: 0; color: #fff; font: 500 2rem/1.3 var(--display); }
.pilot-cta .credai-button { background: var(--credai-yellow); color: var(--credai-ink); }
.pilot-cta .credai-button:hover { background: var(--credai-yellow-hover); }
@media (max-width: 860px) {
  .pilot-hero-inner, .pilot-audience-inner { grid-template-columns: 1fr; }
  .pilot-hero-title { font-size: 2.5rem; }
  .pilot-cta h2 { font-size: 1.6rem; }
}
</style>
