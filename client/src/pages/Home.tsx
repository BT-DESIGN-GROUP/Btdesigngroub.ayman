import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Building2, 
  Cpu, 
  FileText, 
  Ruler, 
  Target, 
  Zap,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  CheckCircle2,
  ClipboardList,
  Map,
  Calendar,
  FileCheck,
  Headphones,
  Construction
} from "lucide-react";
import { APP_LOGO } from "@/const";

export default function Home() {
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={APP_LOGO} alt="BT Design" className="h-12 w-auto" />
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">الخدمات</a>
            <a href="#infrastructure" className="text-sm font-medium hover:text-primary transition-colors">البنية التحتية</a>
            <a href="#software" className="text-sm font-medium hover:text-primary transition-colors">البرامج</a>
            <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">المميزات</a>
            <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">اتصل بنا</a>
          </nav>
          <Button asChild>
            <a href="#contact">تواصل معنا</a>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className="container relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-semibold">
                💪 ما راح ينصبون عليك بعد كدا
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                بيتي للتصميم
                <span className="block text-primary mt-2">BT Design Group</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                مهندسون متخصصون يحققون أحلامك ويوفرون أموالك 🤝
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="text-lg" asChild>
                  <a href="#contact">ابدأ مشروعك الآن</a>
                </Button>
                <Button size="lg" variant="outline" className="text-lg" asChild>
                  <a href="#services">استكشف خدماتنا</a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/structural-bim.jpg" 
                alt="BIM Structure" 
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">خدماتنا الهندسية</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              نقدم مجموعة شاملة من الخدمات الهندسية المتخصصة
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">التصميم الإنشائي</h3>
                <p className="text-muted-foreground">
                  تصميم إنشائي متقدم باستخدام أحدث البرامج الهندسية (SAP2000, ETABS, SAFE)
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">مشاريع BIM متكاملة</h3>
                <p className="text-muted-foreground">
                  نمذجة معلومات البناء الكاملة باستخدام Revit وتقنيات BIM المتقدمة
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">الرسومات التنفيذية</h3>
                <p className="text-muted-foreground">
                  رسومات شوب دروينج دقيقة لحديد التسليح والخرسانة بمعايير دولية
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Ruler className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold">حصر الكميات</h3>
                <p className="text-muted-foreground">
                  حصر كميات دقيق وتسعير شامل لجميع عناصر المشروع
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold">التصميم المعماري</h3>
                <p className="text-muted-foreground">
                  تصاميم معمارية إبداعية تجمع بين الجمال والوظيفة
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold">الديكور الداخلي والخارجي</h3>
                <p className="text-muted-foreground">
                  تصاميم ديكور عصرية باستخدام 3Ds MAX و Vray
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Infrastructure Services Section */}
      <section id="infrastructure" className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">خدمات أعمال البنية التحتية</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              حلول متكاملة لإدارة وتنفيذ مشاريع البنية التحتية
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow border-primary/20 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img src="/infrastructure-boq.jpg" alt="حصر أعمال" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <ClipboardList className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">حصر أعمال</h3>
                <p className="text-muted-foreground">
                  حصر دقيق للكميات والأعمال المنفذة في مشاريع البنية التحتية بمعايير احترافية
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-primary/20 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img src="/infrastructure-gis.jpg" alt="GIS & KMZ" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Map className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">GIS & KMZ</h3>
                <p className="text-muted-foreground">
                  نظم المعلومات الجغرافية لتحليل وإدارة البيانات المكانية للمشاريع
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-primary/20 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img src="/infrastructure-schedule.jpg" alt="جداول زمنية وتخطيط" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">جداول زمنية وتخطيط</h3>
                <p className="text-muted-foreground">
                  إعداد جداول زمنية تفصيلية وتخطيط محكم لتنفيذ المشاريع بكفاءة
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-primary/20 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img src="/infrastructure-payment.jpg" alt="مستخلصات" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <FileCheck className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold">مستخلصات</h3>
                <p className="text-muted-foreground">
                  إعداد مستخلصات الأعمال المنفذة بدقة وشفافية عالية
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-primary/20 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img src="/infrastructure-support.jpg" alt="دعم فني وتقني" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Headphones className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold">دعم فني وتقني</h3>
                <p className="text-muted-foreground">
                  دعم فني متخصص واستشارات تقنية لمشاريع البنية التحتية
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-primary/20 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img src="/infrastructure-asbuilt.jpg" alt="As Built" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Construction className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold">As Built</h3>
                <p className="text-muted-foreground">
                  إعداد رسومات As Built دقيقة توثق الوضع الفعلي للمنشآت بعد التنفيذ
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Software Section */}
      <section id="software" className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">
              Mastering Engineering Software Suite
            </h2>
            <p className="text-lg text-muted-foreground">
              إتقان مجموعة البرامج الهندسية المتكاملة
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="bg-secondary text-secondary-foreground">
              <CardContent className="p-8 space-y-6">
                <h3 className="text-2xl font-bold text-primary">برامج التحليل والتصميم</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">SAP2000</h4>
                      <p className="text-sm text-secondary-foreground/80">
                        تحليل إنشائي متقدم للمنشآت المعقدة بجميع أنواعها
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">ETABS</h4>
                      <p className="text-sm text-secondary-foreground/80">
                        تصميم ونمذجة المباني متعددة الطوابق والمنشآت الخرسانية
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">SAFE</h4>
                      <p className="text-sm text-secondary-foreground/80">
                        تصميم الأساسات والبلاطات الخرسانية بدقة عالية
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-secondary text-secondary-foreground">
              <CardContent className="p-8 space-y-6">
                <h3 className="text-2xl font-bold text-primary">برامج النمذجة والرسم</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">Revit</h4>
                      <p className="text-sm text-secondary-foreground/80">
                        نمذجة معلومات البناء (BIM) لمشاريع متكاملة
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">AutoCAD</h4>
                      <p className="text-sm text-secondary-foreground/80">
                        إعداد الرسومات التنفيذية والتفصيلية بدقة احترافية
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">3Ds MAX & Vray</h4>
                      <p className="text-sm text-secondary-foreground/80">
                        إعداد النماذج والإخراج بإحترافية عالية
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">ArcGIS</h4>
                      <p className="text-sm text-secondary-foreground/80">
                        نظم المعلومات الجغرافية لتحليل وإدارة البيانات المكانية لمشاريع البنية التحتية
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="/bim-structure.jpg" 
                alt="Building the Future" 
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">
                  Building the Future with Precision
                </h2>
                <p className="text-xl text-muted-foreground">
                  نبني المستقبل بالدقة والابتكار
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-6 space-y-2">
                    <Target className="w-8 h-8 text-primary mb-2" />
                    <h3 className="font-bold">Design Precision</h3>
                    <p className="text-sm text-muted-foreground">الدقة في التصميم</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 space-y-2">
                    <Zap className="w-8 h-8 text-primary mb-2" />
                    <h3 className="font-bold">Execution Efficiency</h3>
                    <p className="text-sm text-muted-foreground">الكفاءة في التنفيذ</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 space-y-2">
                    <Cpu className="w-8 h-8 text-accent mb-2" />
                    <h3 className="font-bold">Advanced Technology</h3>
                    <p className="text-sm text-muted-foreground">التقنية المتقدمة</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-accent mb-2" />
                    <h3 className="font-bold">Quality Commitment</h3>
                    <p className="text-sm text-muted-foreground">الالتزام بالجودة</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Standards Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">معايير الجودة الدولية</h2>
            <p className="text-lg text-muted-foreground">
              نلتزم بأعلى المعايير الهندسية العالمية
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="px-6 py-3 bg-primary/10 rounded-lg border-2 border-primary">
              <span className="text-xl font-bold text-primary">SBC</span>
            </div>
            <div className="px-6 py-3 bg-primary/10 rounded-lg border-2 border-primary">
              <span className="text-xl font-bold text-primary">ACI</span>
            </div>
            <div className="px-6 py-3 bg-primary/10 rounded-lg border-2 border-primary">
              <span className="text-xl font-bold text-primary">BS</span>
            </div>
            <div className="px-6 py-3 bg-accent/10 rounded-lg border-2 border-accent">
              <span className="text-xl font-bold text-accent">مواصفات NWC</span>
            </div>
            <div className="px-6 py-3 bg-accent/10 rounded-lg border-2 border-accent">
              <span className="text-xl font-bold text-accent">كود الطرق السعودي</span>
            </div>
            <div className="px-6 py-3 bg-accent/10 rounded-lg border-2 border-accent">
              <span className="text-xl font-bold text-accent">مواصفات الأمانات</span>
            </div>
            <div className="px-6 py-3 bg-accent/10 rounded-lg border-2 border-accent">
              <span className="text-xl font-bold text-accent">كود البنية التحتية</span>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">جاهزون لبيئة العمل السعودية المتطورة</h2>
            <p className="text-lg text-primary font-semibold">Ready for Saudi Projects</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardContent className="p-6 space-y-3">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold">مشاريع متنوعة</h3>
                <p className="text-sm text-muted-foreground">
                  مشاريع سكنية وتجارية ومباني متعددة الطوابق
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6 space-y-3">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold">العمل الجماعي</h3>
                <p className="text-sm text-muted-foreground">
                  العمل ضمن فريق متعدد التخصصات
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6 space-y-3">
                <div className="w-16 h-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-bold">الالتزام بالمواعيد</h3>
                <p className="text-sm text-muted-foreground">
                  الالتزام بالمواعيد النهائية للمشاريع
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6 space-y-3">
                <div className="w-16 h-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
                  <Zap className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-bold">المرونة والتكيف</h3>
                <p className="text-sm text-muted-foreground">
                  المرونة في التعامل مع التعديلات
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-secondary text-secondary-foreground">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">
                Let's Build Together
              </h2>
              <p className="text-2xl">لنبني معاً</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 text-right">
              <Card className="bg-card/10 border-primary/20">
                <CardContent className="p-6 space-y-2">
                  <div className="flex items-center gap-3 justify-end">
                    <div>
                      <p className="text-sm text-muted-foreground">EMAIL</p>
                      <a href="mailto:bt.des.gro@gmail.com" className="text-lg font-semibold hover:text-primary transition-colors">
                        bt.des.gro@gmail.com
                      </a>
                    </div>
                    <Mail className="w-8 h-8 text-accent" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/10 border-primary/20">
                <CardContent className="p-6 space-y-2">
                  <div className="flex items-center gap-3 justify-end">
                    <div>
                      <p className="text-sm text-muted-foreground">PHONE</p>
                      <a href="tel:+201080080770" className="text-lg font-semibold hover:text-primary transition-colors">
                        +20 / 1080080770
                      </a>
                    </div>
                    <Phone className="w-8 h-8 text-accent" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/10 border-primary/20">
                <CardContent className="p-6 space-y-2">
                  <div className="flex items-center gap-3 justify-end">
                    <div>
                      <p className="text-sm text-muted-foreground">LINKEDIN</p>
                      <a 
                        href="https://www.linkedin.com/in/bt-des-gro" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-lg font-semibold hover:text-primary transition-colors"
                      >
                        bt-des-gro
                      </a>
                    </div>
                    <Linkedin className="w-8 h-8 text-accent" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/10 border-primary/20">
                <CardContent className="p-6 space-y-2">
                  <div className="flex items-center gap-3 justify-end">
                    <div>
                      <p className="text-sm text-muted-foreground">LOCATION</p>
                      <p className="text-lg font-semibold">
                        Available for Gulf Countries
                      </p>
                    </div>
                    <MapPin className="w-8 h-8 text-accent" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="pt-8 border-t border-primary/20">
              <h3 className="text-2xl font-bold mb-6 text-accent">Ready to Work | جاهز للعمل</h3>
              <div className="flex flex-wrap justify-center gap-6">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>Immediate Joining | انضمام فوري</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>All Gulf Countries | جميع دول الخليج</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>In-person & Virtual | حضوري وافتراضي</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <img src={APP_LOGO} alt="BT Design" className="h-10 w-auto" />
              <span className="font-bold">BT Design Group</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 BT Design Group. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
