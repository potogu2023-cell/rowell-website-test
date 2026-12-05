import { Link, useParams } from "wouter";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, ExternalLink, Calendar, Eye, BookOpen, FileText } from "lucide-react";
import ReactMarkdown from "react-markdown";

type MethodologyDetails = {
  hplc_system?: string;
  column?: { type?: string; dimensions?: string; particle_size?: string; temperature?: string };
  mobile_phase?: { composition?: string; flow_rate?: string; gradient?: string; ph?: string };
  detection?: { type?: string; wavelength?: string };
};

function parseMethodologyDetails(value: unknown): MethodologyDetails | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const details = value as Record<string, unknown>;
  const readText = (candidate: unknown) => typeof candidate === 'string' ? candidate : undefined;
  const readObject = (candidate: unknown) => candidate && typeof candidate === 'object' && !Array.isArray(candidate)
    ? candidate as Record<string, unknown>
    : undefined;
  const column = readObject(details.column);
  const mobilePhase = readObject(details.mobile_phase);
  const detection = readObject(details.detection);
  return {
    hplc_system: readText(details.hplc_system),
    column: column ? { type: readText(column.type), dimensions: readText(column.dimensions), particle_size: readText(column.particle_size), temperature: readText(column.temperature) } : undefined,
    mobile_phase: mobilePhase ? { composition: readText(mobilePhase.composition), flow_rate: readText(mobilePhase.flow_rate), gradient: readText(mobilePhase.gradient), ph: readText(mobilePhase.ph) } : undefined,
    detection: detection ? { type: readText(detection.type), wavelength: readText(detection.wavelength) } : undefined,
  };
}

export default function LiteratureDetail() {
  const { t } = useTranslation();
  const params = useParams();
  const slug = params.slug as string;

  const { data: literature, isLoading } = trpc.learningCenter.literature.bySlug.useQuery(slug);
  const methodologyDetails = parseMethodologyDetails(literature?.methodologyDetails);

  // Debug: Log literature data
  useEffect(() => {
    if (literature) {
      console.log('Literature Data:', {
        slug: literature.slug,
        contentEnhanced: literature.contentEnhanced,
        hasExpandedAnalysis: !!literature.expandedAnalysis,
        hasMethodologyDetails: !!methodologyDetails,
        hasPracticalGuide: !!literature.practicalGuide,
        hasOriginalPaperUrl: !!literature.originalPaperUrl
      });
    }
  }, [literature]);

  const getAreaBadgeColor = (area: string) => {
    const colors: Record<string, string> = {
      'pharmaceutical': 'bg-blue-100 text-blue-700',
      'environmental': 'bg-green-100 text-green-700',
      'food-safety': 'bg-orange-100 text-orange-700',
      'clinical': 'bg-purple-100 text-purple-700',
      'biopharmaceutical': 'bg-pink-100 text-pink-700',
      'chemical': 'bg-cyan-100 text-cyan-700',
    };
    return colors[area] || 'bg-gray-100 text-gray-700';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <Skeleton className="h-8 w-32 mb-8" />
          <Skeleton className="h-12 w-full mb-4" />
          <Skeleton className="h-6 w-3/4 mb-8" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (!literature) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-3xl font-bold mb-4">{t('common.not_found')}</h1>
          <Link href="/learning-center">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('common.back_to_learning_center')}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link href="/learning-center">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('common.back_to_learning_center')}
            </Button>
          </Link>

          <div className="flex items-center gap-2 mb-4">
            <Badge className={getAreaBadgeColor(literature.applicationArea)}>
              {t(`learningCenter.applicationAreas.${literature.applicationArea}`)}
            </Badge>
            <Badge variant="outline">
              <Calendar className="mr-1 h-3 w-3" />
              {literature.year}
            </Badge>
            <Badge variant="outline">
              <Eye className="mr-1 h-3 w-3" />
              {literature.viewCount} {t('common.views')}
            </Badge>
          </div>

          <h1 className="text-4xl font-bold mb-4 text-gray-900">
            {literature.title}
          </h1>

          <div className="flex items-center gap-4 text-gray-600 mb-6">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              <span className="font-medium">{literature.authors}</span>
            </div>
            <div className="text-sm">
              {literature.journal}
            </div>
          </div>

          {literature.originalPaperUrl && (
            <a 
              href={literature.originalPaperUrl} 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button className="mb-6">
                <FileText className="mr-2 h-4 w-4" />
                {t('literature.readFullPaper')}
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </a>
          )}
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Summary */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>{t('literature.summary')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose max-w-none">
                <ReactMarkdown>{literature.summary}</ReactMarkdown>
              </div>
            </CardContent>
          </Card>

          {/* Key Findings */}
          {literature.keyFindings && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>{t('literature.keyFindings')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose max-w-none">
                  <ReactMarkdown>{literature.keyFindings}</ReactMarkdown>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Relevance to ROWELL */}
          {literature.relevance && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>{t('literature.relevanceToRowell')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose max-w-none">
                  <ReactMarkdown>{literature.relevance}</ReactMarkdown>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Enhanced Content Section */}
          {true && (
            <>
              {/* Expanded Analysis */}
              {literature.expandedAnalysis && (
                <Card className="mb-8">
                  <CardHeader>
                    <CardTitle>{t('literature.expandedAnalysis')}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose max-w-none">
                      <ReactMarkdown>{literature.expandedAnalysis}</ReactMarkdown>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Methodology Details */}
              {methodologyDetails && (
                <Card className="mb-8">
                  <CardHeader>
                    <CardTitle>{t('literature.methodologyDetails')}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {methodologyDetails.hplc_system && (
                        <div>
                          <h4 className="font-semibold text-gray-700 mb-2">HPLC System</h4>
                          <p className="text-gray-600">{methodologyDetails.hplc_system}</p>
                        </div>
                      )}
                      {methodologyDetails.column && (
                        <div>
                          <h4 className="font-semibold text-gray-700 mb-2">Column</h4>
                          <dl className="grid grid-cols-2 gap-2 text-sm">
                            <dt className="text-gray-600">Type:</dt>
                            <dd className="text-gray-800">{methodologyDetails.column.type}</dd>
                            <dt className="text-gray-600">Dimensions:</dt>
                            <dd className="text-gray-800">{methodologyDetails.column.dimensions}</dd>
                            <dt className="text-gray-600">Particle Size:</dt>
                            <dd className="text-gray-800">{methodologyDetails.column.particle_size}</dd>
                            {methodologyDetails.column.temperature && (
                              <>
                                <dt className="text-gray-600">Temperature:</dt>
                                <dd className="text-gray-800">{methodologyDetails.column.temperature}</dd>
                              </>
                            )}
                          </dl>
                        </div>
                      )}
                      {methodologyDetails.mobile_phase && (
                        <div>
                          <h4 className="font-semibold text-gray-700 mb-2">Mobile Phase</h4>
                          <dl className="grid grid-cols-2 gap-2 text-sm">
                            <dt className="text-gray-600">Composition:</dt>
                            <dd className="text-gray-800">{methodologyDetails.mobile_phase.composition}</dd>
                            <dt className="text-gray-600">Flow Rate:</dt>
                            <dd className="text-gray-800">{methodologyDetails.mobile_phase.flow_rate}</dd>
                            <dt className="text-gray-600">Gradient:</dt>
                            <dd className="text-gray-800">{methodologyDetails.mobile_phase.gradient}</dd>
                            {methodologyDetails.mobile_phase.ph && (
                              <>
                                <dt className="text-gray-600">pH:</dt>
                                <dd className="text-gray-800">{methodologyDetails.mobile_phase.ph}</dd>
                              </>
                            )}
                          </dl>
                        </div>
                      )}
                      {methodologyDetails.detection && (
                        <div>
                          <h4 className="font-semibold text-gray-700 mb-2">Detection</h4>
                          <dl className="grid grid-cols-2 gap-2 text-sm">
                            <dt className="text-gray-600">Type:</dt>
                            <dd className="text-gray-800">{methodologyDetails.detection.type}</dd>
                            <dt className="text-gray-600">Wavelength:</dt>
                            <dd className="text-gray-800">{methodologyDetails.detection.wavelength}</dd>
                          </dl>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Practical Application Guide */}
              {literature.practicalGuide && (
                <Card className="mb-8">
                  <CardHeader>
                    <CardTitle>{t('literature.practicalGuide')}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose max-w-none">
                      <ReactMarkdown>{literature.practicalGuide}</ReactMarkdown>
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          )}

          {/* Metadata */}
          <Card>
            <CardHeader>
              <CardTitle>{t('literature.publicationDetails')}</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid grid-cols-2 gap-4">
                <div>
                  <dt className="font-semibold text-gray-700">{t('literature.doi')}</dt>
                  <dd className="text-gray-600">{literature.doi || 'N/A'}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-700">{t('literature.year')}</dt>
                  <dd className="text-gray-600">{literature.year}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="font-semibold text-gray-700">{t('literature.journal')}</dt>
                  <dd className="text-gray-600">{literature.journal}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
