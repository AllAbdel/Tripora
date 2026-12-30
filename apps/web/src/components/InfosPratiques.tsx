import { Car, ChevronDown, Clock, ExternalLink, IdCard, Phone, Plug, ShieldAlert, Stamp, Wallet } from 'lucide-react';
import {
  besoinDAdaptateur,
  codeDuPays,
  currencyForCountry,
  nomDeDevise,
  decalageLisible,
  ecartAvecUtc,
  formatDate,
  infosPratiques,
  localeActive,
  tensionBasse,
  validiteDuPasseport,
  type Destination,
  type NumeroDUrgence,
} from '@tripora/core';
import { Card, CardBody } from '@/components/ui/Card';
import { Drapeau } from '@/components/Drapeau';
import { FormaliteDEntree } from '@/components/FormaliteDEntree';
import { useAvisDuPays } from '@/lib/avis';
import { useFormaliteDEntree } from '@/lib/visas';
import { useLangueActive } from '@/stores/langue';
import { nomDuPays, usePasseports } from '@/stores/passeports';

/**
 * Ce qu'on cherche la veille du départ, ou sur place : faut-il un adaptateur,
 * quel est le numéro des secours, de quel côté roule-t-on, quelle heure est-il
 * là-bas. Sans réseau, calculé depuis la destination et la ville de départ
 * (le visa, depuis les passeports du profil quand la personne les a donnés).
 * Et où ne pas aller, quand une partie du pays est déconseillée.
 */

const NOMS_DES_SERVICES: Record<NonNullable<NumeroDUrgence['service']>, string> = {
  police: 'Police',
  ambulance: 'Ambulance',
  pompiers: 'Pompiers',
  'police touristique': 'Police touristique',
};

export function InfosPratiques({
  destination,
  paysDeDepart,
  retour,
  maintenant,
}: {
  destination: Destination;
  /** Le pays de la ville de départ, en toutes lettres (« France »). */
  paysDeDepart: string | undefined;
  /** Le dernier jour possible du voyage (`retourAuPlusTard`), pour juger le passeport. */
  retour?: string | null;
  maintenant?: Date;
}) {
  const infos = infosPratiques(destination.countryCode);
  const depart = codeDuPays(paysDeDepart);
  const passeports = usePasseports((etat) => etat.passeports);
  const visa = useFormaliteDEntree(depart, destination.countryCode, passeports);
  const expirations = usePasseports((etat) => etat.expirations);
  const { zones, page } = useAvisDuPays(destination.countryCode, useLangueActive());
  if (!infos) return null;

  const memePays = depart === destination.countryCode.toUpperCase();
  const besoin = besoinDAdaptateur(depart, destination.countryCode);
  const departInfos = depart ? infosPratiques(depart) : undefined;
  const devise = currencyForCountry(destination.countryCode);

  const labas = destination.timezone ? ecartAvecUtc(destination.timezone, maintenant) : undefined;
  const ici = -(maintenant ?? new Date()).getTimezoneOffset();
  const decalage = labas === undefined ? undefined : labas - ici;

  const prises = `Prises de type ${infos.prises.join(', ')} · ${infos.tension} V`;
  const verdict =
    memePays ? null
    : besoin === 'aucun' ? 'Pas besoin d’adaptateur.'
    : besoin === 'fiches-plates' ? 'Les chargeurs à fiche plate passent ; pour les fiches rondes épaisses, un adaptateur.'
    : besoin === 'necessaire' ? 'Adaptateur nécessaire.'
    : null;

  return (
    <Card>
      <CardBody className="space-y-3">
        <h2 className="flex items-center gap-2 font-semibold">
          <Drapeau code={destination.countryCode} pays={destination.country} className="h-4" />
          Infos pratiques · {destination.country}
        </h2>

        <dl className="space-y-2.5 text-sm">
          {visa && !memePays && (
            <Ligne icone={Stamp} titre="Visa">
              <FormaliteDEntree reponse={visa} />
            </Ligne>
          )}

          {!memePays && (
            <ValiditeDuPasseport
              // Le passeport qui répond au visa ; à défaut, le seul déclaré.
              passeport={visa?.passeport ?? (passeports.length === 1 ? passeports[0]! : null)}
              expirations={expirations}
              retour={retour ?? null}
            />
          )}

          {zones && !memePays && (
            <Ligne icone={ShieldAlert} titre="Zones déconseillées">
              {zones.resume}
              <span className="text-muted block text-xs">
                <a href={zones.page} target="_blank" rel="noopener noreferrer" className="underline">
                  {zones.selon === 'FR' ? 'D’après la France' : 'D’après le Royaume-Uni'}
                </a>{' '}
                <span>· relevé le {formatDate(zones.releve, { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </span>
            </Ligne>
          )}

          <Ligne icone={Phone} titre="Urgences">
            {infos.urgences.length > 0 ? (
              <span className="flex flex-wrap gap-x-3 gap-y-1">
                {infos.urgences.map((urgence) => (
                  <a
                    key={`${urgence.service ?? 'general'}-${urgence.numero}`}
                    href={`tel:${urgence.numero}`}
                    className="text-brand-600 dark:text-brand-300 font-semibold underline"
                  >
                    {urgence.service ? `${NOMS_DES_SERVICES[urgence.service]} ${urgence.numero}` : urgence.numero}
                  </a>
                ))}
              </span>
            ) : (
              <span className="text-muted">À vérifier dans les conseils officiels, plus bas.</span>
            )}
          </Ligne>
        </dl>

        <details className="group border-t border-[color:var(--border-subtle)]">
          <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 text-sm [&::-webkit-details-marker]:hidden">
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">Prises, conduite, monnaie et heure</span>
              {verdict && <span className="text-muted block">{verdict}</span>}
            </span>
            <ChevronDown
              className="text-muted size-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <dl className="space-y-2.5 pt-1 pb-2 text-sm">
            <Ligne icone={Plug} titre="Électricité">
              {prises}
              {tensionBasse(infos.tension) && !(departInfos && tensionBasse(departInfos.tension)) && (
                <span className="text-muted block text-xs">
                  Courant faible : les chargeurs récents acceptent tout, pas un sèche-cheveux ni un fer
                  à lisser européens.
                </span>
              )}
            </Ligne>

            <Ligne icone={Car} titre="Sur la route">
              {infos.conduite === 'gauche' ? (
                <strong>On roule à gauche.</strong>
              ) : (
                'On roule à droite.'
              )}
            </Ligne>

            {devise && (
              <Ligne icone={Wallet} titre="Monnaie">
                {majuscule(nomDeDevise(devise))} ({devise})
              </Ligne>
            )}

            {decalage !== undefined && !memePays && (
              <Ligne icone={Clock} titre="Heure">
                {decalage === 0 ? 'La même heure qu’ici.' : `${decalageLisible(decalage)} par rapport à votre heure.`}
              </Ligne>
            )}
          </dl>
        </details>

        <a
          href={page}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-600 dark:text-brand-300 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold"
        >
          Conseils aux voyageurs, sécurité et formalités
          <ExternalLink className="size-3.5" aria-hidden />
        </a>
      </CardBody>
    </Card>
  );
}

/**
 * Une ligne de la liste : le terme et sa valeur, directement dans le groupe
 * (`dl > div > dt + dd`). Le pictogramme vit dans le terme : un élément de
 * plus entre la liste et ses termes, et les lecteurs d'écran ne lisent plus
 * une liste de définitions, mais du texte en vrac.
 */
/**
 * « Votre passeport expire le 3 mars 2027 » : seulement quand la personne a
 * donné la date d'expiration du passeport de ce voyage, et que le retour est
 * situé. Rien n'est dit sinon — on ne devine pas une date d'expiration.
 */
function ValiditeDuPasseport({
  passeport,
  expirations,
  retour,
}: {
  passeport: string | null;
  expirations: Readonly<Record<string, string>>;
  retour: string | null;
}) {
  const expiration = passeport ? expirations[passeport] : undefined;
  if (!passeport || !expiration || !retour) return null;
  const validite = validiteDuPasseport(expiration, retour);
  const date = formatDate(`${expiration}T12:00:00Z`, { day: 'numeric', month: 'long', year: 'numeric' });
  const nom = nomDuPays(passeport, localeActive());
  return (
    <Ligne icone={IdCard} titre="Passeport">
      {validite === 'valable' ? (
        <span>{`Votre passeport (${nom}) reste valable plus de six mois après le retour.`}</span>
      ) : (
        <strong className="text-gold-700 dark:text-gold-300 block">
          {validite === 'expire-avant-le-retour'
            ? `Votre passeport (${nom}) expire le ${date}, avant la fin du voyage : renouvelez-le avant de partir.`
            : `Votre passeport (${nom}) expire le ${date} : beaucoup de pays exigent six mois de validité après le retour. Vérifiez la règle de celui-ci.`}
        </strong>
      )}
    </Ligne>
  );
}

function Ligne({ icone: Icone, titre, children }: { icone: typeof Plug; titre: string; children: React.ReactNode }) {
  return (
    <div className="relative min-w-0 ps-7">
      <dt className="text-muted text-xs">
        <Icone className="text-muted absolute start-0 top-0.5 size-4" aria-hidden />
        {titre}
      </dt>
      <dd>{children}</dd>
    </div>
  );
}

function majuscule(texte: string): string {
  return texte.charAt(0).toUpperCase() + texte.slice(1);
}
