<script>
  import { SITE, DONATE_URL, pricePerUser } from '$lib/config.js';
  import { makeServicesEN, makeServicesFR } from '$lib/services.js';
  import { t, getLang } from '$lib/i18n/index.svelte.js';
  import { reveal } from '$lib/actions/reveal.js';

  // Get services for current locale
  const services = $derived(getLang() === 'fr' ? makeServicesFR(pricePerUser) : makeServicesEN(pricePerUser));

  // Get unique categories from services
  const allLabel = t('services.filterAll');
  const categories = $derived([allLabel, ...new Set(services.map(s => s.category))]);
  let selectedCategory = $state(allLabel);

  // Filter services based on selected category
  const filteredServices = $derived(
    selectedCategory === allLabel
      ? services
      : services.filter(s => s.category === selectedCategory)
  );
</script>

<svelte:head>
  <title>{t('services.title')} — {SITE.name}</title>
  <meta name="description" content={t('services.subtitle')} />
</svelte:head>

<section class="mb-10">
  <p class="label-caps">{t('services.kicker')}</p>
  <h1 class="mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
    {t('services.title')}
  </h1>
  <p class="mt-3 max-w-2xl text-sm leading-relaxed text-dim">{t('services.subtitle')}</p>
</section>

<!-- Category Filter Dropdown -->
<div class="mb-8">
  <label for="category-filter" class="sr-only">{t('services.filterByCategory')}</label>
  <select
    id="category-filter"
    bind:value={selectedCategory}
    class="w-full md:w-64 rounded-full border border-edge bg-panel-2 px-4 py-2.5 text-sm text-slate-200 focus:border-iris/40 focus:outline-none focus:ring-2 focus:ring-iris/20 transition-colors appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2394a3b8%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')]_no-repeat_bg-right-3_bg-center pr-10"
  >
    {#each categories as category}
      <option value={category}>{category}</option>
    {/each}
  </select>
</div>

<div class="grid gap-6 md:grid-cols-2">
  {#each filteredServices as service, i (service.id)}
    <article class="panel flex flex-col p-6 transition-colors hover:border-iris/40" use:reveal={i * 70}>
      {#if service.badge}
        <span
          class="mb-4 w-fit rounded-full border border-warn/40 bg-warn/10 px-2.5 py-1 text-[0.68rem] font-medium text-warn"
        >
          {service.badge}
        </span>
      {/if}

      <h2 class="text-lg font-semibold text-slate-100">{service.name}</h2>
      {#if service.tagline}
        <p class="mt-1 text-sm text-iris">{service.tagline}</p>
      {/if}
      {#if service.description}
        <p class="mt-4 text-sm leading-relaxed text-dim">{service.description}</p>
      {/if}

      {#if service.features?.length}
        <p class="label-caps mt-5">{t('services.featuresTitle')}</p>
        <ul class="mt-3 mb-3 space-y-2 text-sm text-slate-300">
          {#each service.features as feature (feature)}
            <li class="flex items-start gap-2.5">
              <svg
                class="mt-1.5 h-4 w-4 shrink-0 text-signal"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                aria-hidden="true"
              >
                <path d="m5 13 4 4L19 7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              {feature}
            </li>
          {/each}
        </ul>
      {/if}

      <div class="mt-auto border-t border-edge/60 pt-4">
        {#if service.priceCents === 'Custom quote' || service.priceCents === 'Devis sur mesure'}
          <p class="font-mono text-sm font-semibold text-signal">{service.priceCents}</p>
          {#if service.priceCentsNote}
            <p class="mt-1 text-xs text-dim">{service.priceCentsNote}</p>
          {/if}
        {:else if service.priceCents === 'TBD' || service.priceCents === 'À définir'}
          <p class="font-mono text-sm font-semibold text-signal">{service.priceCents}</p>
          {#if service.priceCentsNote}
            <p class="mt-1 text-xs text-dim">{service.priceCentsNote}</p>
          {/if}
        {:else}
          <p class="font-mono text-sm font-semibold text-signal">
            {pricePerUser(1)}€ {getLang() === 'fr' ? 'par mois' : 'per month'}
          </p>
          <p class="mt-1 text-xs text-dim">
            {getLang() === 'fr' ? 'Tarif unique — même prix pour tous les services' : 'Flat rate — same price for all services'}
          </p>
        {/if}
      </div>
    </article>
  {/each}
</div>

<section class="panel mt-10 flex flex-wrap items-center justify-between gap-4 p-6">
  <p class="text-sm text-dim">
    {t('services.contactCta').replace('{email}', SITE.contactEmail)}
  </p>
  <div class="flex gap-3">
    <a
      href="/tos"
      class="lift rounded-full border border-edge bg-panel-2 px-4 py-1.5 text-sm text-slate-300 hover:border-iris/40 hover:text-iris"
    >
      {t('footer.tos')}
    </a>
    {#if DONATE_URL}
      <a
        href={DONATE_URL}
        target="_blank"
        rel="noopener noreferrer"
        class="lift rounded-full border border-warn/40 bg-warn/10 px-4 py-1.5 text-sm text-warn hover:bg-warn/20"
      >
        {t('home.donationsCta')}
      </a>
    {/if}
  </div>
</section>
