'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'TechFlow',
  tagline: 'Streamline your business operations with intelligent SaaS solutions that scale',
  description:
    'Empowering businesses with cutting-edge technology solutions for the modern digital landscape.',

  // Company Links
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
  ],

  // Legal Links
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],

  // Social Links
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com', icon: 'github' },
    { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
  ],

  // Contact Info
  contactEmail: 'hello@techflow.com',
  contactPhone: '+1 (555) 123-4567',
  address: 'San Francisco, CA',

  // Newsletter
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest updates and insights delivered to your inbox.',
  newsletterPlaceholder: 'Enter your email',
  newsletterButtonText: 'Subscribe',

  // Copyright
  copyrightText: '© 2024 TechFlow. All rights reserved.',

  // CTA
  ctaTitle: 'Ready to get started?',
  ctaDescription: 'Join thousands of businesses already using our platform.',
  ctaButtonText: 'Start Free Trial',
  ctaButtonHref: '/signup',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(href);
    }
  };

  const renderSocialIcon = (iconType: string) => {
    switch (iconType) {
      case 'github':
        return <Github className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      default:
        return <Mail className="h-5 w-5" />;
    }
  };

  return (
    <section id="footer" className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid gap-12 lg:grid-cols-4 md:grid-cols-2">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  <span data-editable="companyName">{config.companyName}</span>
                </h3>
                <p className="text-sm mb-4">
                  <span data-editable="tagline">{config.tagline}</span>
                </p>
                <p className="text-sm leading-relaxed">
                  <span data-editable="description">{config.description}</span>
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4" />
                  <span className="text-sm" data-editable="contactEmail">
                    {config.contactEmail}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4" />
                  <span className="text-sm" data-editable="contactPhone">
                    {config.contactPhone}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm" data-editable="address">
                    {config.address}
                  </span>
                </div>
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-3">
                {config.companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleNavigation(link.href)}
                      className="text-sm hover:text-foreground transition-colors"
                      data-editable-href={`companyLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal & Social */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-3 mb-8">
                {config.legalLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleNavigation(link.href)}
                      className="text-sm hover:text-foreground transition-colors"
                      data-editable-href={`legalLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>

              {/* Social Links */}
              <div>
                <h4 className="font-semibold text-foreground mb-4">Follow Us</h4>
                <div className="flex gap-3">
                  {config.socialLinks.map((social, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleNavigation(social.href)}
                      className="p-2 bg-background hover:bg-accent rounded-lg transition-colors"
                      aria-label={social.label}
                      data-editable-href={`socialLinks[${idx}].href`}
                      data-href={social.href}
                    >
                      {renderSocialIcon(social.icon)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom Section */}
        <div className="py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Copyright */}
            <p className="text-sm">
              <span data-editable="copyrightText">{config.copyrightText}</span>
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">
                  <span data-editable="ctaTitle">{config.ctaTitle}</span>
                </p>
                <p className="text-xs">
                  <span data-editable="ctaDescription">{config.ctaDescription}</span>
                </p>
              </div>
              <Button
                onClick={() => handleNavigation(config.ctaButtonHref)}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-editable-href="ctaButtonHref"
                data-href={config.ctaButtonHref}
              >
                <span data-editable="ctaButtonText">{config.ctaButtonText}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
