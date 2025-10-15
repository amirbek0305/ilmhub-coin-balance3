// Libraries
import { motion } from "motion/react";
import {
  Coins,
  BookOpen,
  Award,
  Users,
  TrendingUp,
  Video,
  MessageCircle,
  Shield,
  Zap,
  Target,
  Bell,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router";

// Components
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";

// Contexts
import { useLanguage } from "../../contexts/LanguageContext";

const mainFeatures = [
  {
    icon: Coins,
    titleKey: "features.reward.title",
    descriptionKey: "features.reward.description",
    gradient: "from-yellow-400 to-orange-400",
    features: [
      "features.reward.feature1",
      "features.reward.feature2",
      "features.reward.feature3",
      "features.reward.feature4",
    ],
  },
  {
    icon: BookOpen,
    titleKey: "features.interactive.title",
    descriptionKey: "features.interactive.description",
    gradient: "from-blue-400 to-indigo-400",
    features: [
      "features.interactive.feature1",
      "features.interactive.feature2",
      "features.interactive.feature3",
      "features.interactive.feature4",
    ],
  },
  {
    icon: Award,
    titleKey: "features.achievements.title",
    descriptionKey: "features.achievements.description",
    gradient: "from-purple-400 to-pink-400",
    features: [
      "features.achievements.feature1",
      "features.achievements.feature2",
      "features.achievements.feature3",
      "features.achievements.feature4",
    ],
  },
  {
    icon: TrendingUp,
    titleKey: "features.dashboard.title",
    descriptionKey: "features.dashboard.description",
    gradient: "from-green-400 to-emerald-400",
    features: [
      "features.dashboard.feature1",
      "features.dashboard.feature2",
      "features.dashboard.feature3",
      "features.dashboard.feature4",
    ],
  },
  {
    icon: Users,
    titleKey: "features.mentorship.title",
    descriptionKey: "features.mentorship.description",
    gradient: "from-red-400 to-pink-400",
    features: [
      "features.mentorship.feature1",
      "features.mentorship.feature2",
      "features.mentorship.feature3",
      "features.mentorship.feature4",
    ],
  },
  {
    icon: Video,
    titleKey: "features.live.title",
    descriptionKey: "features.live.description",
    gradient: "from-cyan-400 to-blue-400",
    features: [
      "features.live.feature1",
      "features.live.feature2",
      "features.live.feature3",
      "features.live.feature4",
    ],
  },
];

const additionalFeatures = [
  {
    icon: MessageCircle,
    titleKey: "features.additional.forums",
    descriptionKey: "features.additional.forumsDesc",
  },
  {
    icon: Shield,
    titleKey: "features.additional.secure",
    descriptionKey: "features.additional.secureDesc",
  },
  { icon: Zap, titleKey: "features.additional.quick", descriptionKey: "features.additional.quickDesc" },
  {
    icon: Target,
    titleKey: "features.additional.goals",
    descriptionKey: "features.additional.goalsDesc",
  },
  { icon: Bell, titleKey: "features.additional.reminders", descriptionKey: "features.additional.remindersDesc" },
  {
    icon: CheckCircle2,
    titleKey: "features.additional.reports",
    descriptionKey: "features.additional.reportsDesc",
  },
];

export default function Features({ onNavigate }) {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl lg:text-6xl text-gray-800 mb-6">
              {t('features.title')}{" "}
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                {t('features.titleHighlight')}
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('features.subtitle')}
            </p>
          </motion.div>

          {/* Main Features */}
          <div className="space-y-8 mb-20">
            {mainFeatures.map((feature, index) => (
              <motion.div
                key={t(feature.titleKey)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-8 bg-white border-gray-200 rounded-3xl hover:shadow-2xl transition-all duration-300">
                  <div className="grid lg:grid-cols-3 gap-8 items-center">
                    <div className="lg:col-span-2">
                      <div className="flex items-start gap-4 mb-4">
                        <div
                          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}
                        >
                          <feature.icon className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h3 className="text-2xl text-gray-800 mb-2">
                            {t(feature.titleKey)}
                          </h3>
                          <p className="text-gray-600">{t(feature.descriptionKey)}</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-2xl p-6">
                      <h4 className="text-sm text-gray-500 mb-4">
                        {t('features.keyFeatures')}
                      </h4>
                      <ul className="space-y-3">
                        {feature.features.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-sm text-gray-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span>{t(item)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Additional Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-3xl text-gray-800 text-center mb-12">
              {t('features.andMore')}
            </h2>
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
              {additionalFeatures.map((feature, index) => (
                <motion.div
                  key={t(feature.titleKey)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <Card className="p-6 bg-white border-gray-200 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center h-full">
                    <feature.icon className="w-8 h-8 text-blue-500 mx-auto mb-3" />
                    <h4 className="text-sm text-gray-800 mb-1">
                      {t(feature.titleKey)}
                    </h4>
                    <p className="text-xs text-gray-600">
                      {t(feature.descriptionKey)}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Card className="p-12 bg-gradient-to-br from-blue-400 to-green-400 border-0 rounded-3xl text-white">
              <h2 className="text-3xl mb-4">
                {t('features.cta.title')}
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                {t('features.cta.description')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => navigate("/login")}
                  className="bg-white hover:bg-gray-100 text-blue-600 rounded-full px-8 py-6 shadow-lg hover:shadow-xl transition-all"
                >
                  {t('features.cta.startLearning')}
                </Button>
                <Button
                  onClick={() => navigate("/contact")}
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 rounded-full px-8 py-6 transition-all"
                >
                  {t('features.cta.contactUs')}
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
