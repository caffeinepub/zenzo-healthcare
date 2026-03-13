import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitInquiry } from "@/hooks/useQueries";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const employeeOptions: { label: string; value: string; bigint: bigint }[] = [
  { label: "1 – 50 employees", value: "1-50", bigint: 50n },
  { label: "51 – 200 employees", value: "51-200", bigint: 200n },
  { label: "201 – 500 employees", value: "201-500", bigint: 500n },
  { label: "500+ employees", value: "500+", bigint: 1000n },
];

export default function ContactForm() {
  const [form, setForm] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    message: "",
    numEmployees: "",
  });

  const { mutateAsync, isPending, isSuccess, isError, reset } =
    useSubmitInquiry();

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const emp = employeeOptions.find((o) => o.value === form.numEmployees);
    if (!emp) return;
    await mutateAsync({
      companyName: form.companyName,
      contactName: form.contactName,
      email: form.email,
      phone: form.phone,
      message: form.message,
      numEmployees: emp.bigint,
    });
  }

  return (
    <section id="contact" className="section-pad bg-secondary/30">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            Get Started
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Partner With Zenzo
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Tell us about your company and team. We'll design a wellness program
            that truly makes a difference.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 px-8 bg-card rounded-2xl border border-border shadow-card"
              data-ocid="contact.success_state"
            >
              <CheckCircle2 size={56} className="text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3">Inquiry Submitted!</h3>
              <p className="text-muted-foreground mb-8">
                Thank you for reaching out. Our team will contact you within 24
                hours to discuss your wellness partnership.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  reset();
                  setForm({
                    companyName: "",
                    contactName: "",
                    email: "",
                    phone: "",
                    message: "",
                    numEmployees: "",
                  });
                }}
                data-ocid="contact.success.secondary_button"
              >
                Submit Another Inquiry
              </Button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleSubmit}
              className="bg-card rounded-2xl border border-border shadow-card p-8 md:p-10 space-y-6"
              data-ocid="contact.modal"
            >
              {isError && (
                <div
                  className="flex items-center gap-3 p-4 rounded-lg bg-destructive/10 text-destructive text-sm"
                  data-ocid="contact.error_state"
                >
                  <AlertCircle size={16} />
                  <span>Something went wrong. Please try again.</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name *</Label>
                  <Input
                    id="companyName"
                    name="companyName"
                    value={form.companyName}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Flipkart"
                    data-ocid="contact.companyname.input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contactName">Contact Name *</Label>
                  <Input
                    id="contactName"
                    name="contactName"
                    value={form.contactName}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    data-ocid="contact.contactname.input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Work Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@company.com"
                    data-ocid="contact.email.input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    data-ocid="contact.phone.input"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="numEmployees">Number of Employees *</Label>
                <Select
                  value={form.numEmployees}
                  onValueChange={(v) =>
                    setForm((p) => ({ ...p, numEmployees: v }))
                  }
                  required
                >
                  <SelectTrigger data-ocid="contact.employees.select">
                    <SelectValue placeholder="Select company size" />
                  </SelectTrigger>
                  <SelectContent>
                    {employeeOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell us about your team's wellness goals and what kind of sessions you're interested in..."
                  data-ocid="contact.message.textarea"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isPending || !form.numEmployees}
                className="w-full bg-primary text-primary-foreground font-semibold"
                data-ocid="contact.submit_button"
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Partnership Inquiry"
                )}
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
