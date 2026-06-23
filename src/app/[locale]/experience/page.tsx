import { Flex, Heading, Text } from '@/once-ui/components';
import { baseURL, renderContent } from '@/app/resources';
import styles from '@/components/experience/experience.module.scss';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';

export async function generateMetadata(
    { params: { locale } }: { params: { locale: string } }
) {
    const t = await getTranslations();
    const { experience } = renderContent(t);

    const title = experience.work?.title ?? experience.title;
    const description = experience.description;
    const ogImage = `https://${baseURL}/og?title=${encodeURIComponent(title)}`;

    return {
        title,
        description,
        openGraph: {
            title,
            description,
            type: 'website',
            url: `https://${baseURL}/${locale}/experience`,
            images: [{ url: ogImage, alt: title }],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [ogImage],
        },
    };
}

export default function Experience(
    { params: { locale } }: { params: { locale: string } }
) {
    unstable_setRequestLocale(locale);
    const t = useTranslations();
    const { person, experience } = renderContent(t);

    return (
        <Flex
            fillWidth
            maxWidth="m"
            direction="column"
            gap="8">
            <script
                type="application/ld+json"
                suppressHydrationWarning
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'CollectionPage',
                        headline: experience.title,
                        description: experience.description,
                        url: `https://${baseURL}/experience`,
                        image: `${baseURL}/og?title=Work%20Experience`,
                        author: {
                            '@type': 'Person',
                            name: person.name,
                        },
                    }),
                }}
            />

            {experience.work?.display && (
                <Flex direction="column" gap="l">
                    <Flex direction="column" gap="4" marginBottom="4">
                        <Heading variant="display-strong-m">{experience.work.title}</Heading>
                        <Text variant="body-default-m" onBackground="neutral-weak">
                            {experience.description}
                        </Text>
                    </Flex>

                    <div className={styles.timeline}>
                        {experience.work.experiences.map((exp, index) => (
                            <article
                                key={`${exp.company}-${exp.timeframe}-${index}`}
                                className={styles.entry}>
                                <span className={styles.dot} aria-hidden="true" />

                                <Flex
                                    fillWidth
                                    direction="column"
                                    gap="m">
                                    <Flex
                                        fillWidth
                                        justifyContent="space-between"
                                        alignItems="flex-start"
                                        wrap
                                        gap="4">
                                        <Flex direction="column" gap="2">
                                            <Text
                                                id={exp.company}
                                                variant="heading-strong-l">
                                                {exp.company}
                                            </Text>
                                            <Text
                                                variant="heading-default-xs"
                                                onBackground="neutral-weak">
                                                {exp.role}
                                            </Text>
                                        </Flex>
                                        <Text
                                            variant="heading-default-xs"
                                            onBackground="neutral-weak"
                                            style={{ whiteSpace: 'nowrap' }}>
                                            {exp.timeframe}
                                        </Text>
                                    </Flex>

                                    <p className={styles.dutiesLabel}>
                                        Key Duties and Responsibilities
                                    </p>

                                    <ul className={styles.achievements}>
                                        {exp.achievements.map((achievement, achIndex) => (
                                            <li key={achIndex} className={styles.achievement}>
                                                <Text
                                                    as="span"
                                                    variant="body-default-m"
                                                    onBackground="neutral-weak">
                                                    {achievement}
                                                </Text>
                                            </li>
                                        ))}
                                    </ul>
                                </Flex>
                            </article>
                        ))}
                    </div>
                </Flex>
            )}
        </Flex>
    );
}
