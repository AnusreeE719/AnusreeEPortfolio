import { useForm } from "react-hook-form";
import { motion } from "motion/react";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/SectionHeader";
import { fadeUp } from "@/lib/animations";

type ContactFormValues = {
    name: string;
    subject: string,
    message:string;
    email:string;
    phone:string;
}
const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

export const Contact = () => {
    const form = useForm<ContactFormValues>({
        defaultValues: {
            name:'',
            subject:'',
            email:'',
            phone:'',
            message:'',
        }
    })
    const onSubmit = async (values: ContactFormValues) => {
  try {
    const formData = new FormData();
    formData.append("access_key", accessKey);  
    formData.append("from_name", values.name);
    formData.append("subject", values.subject);
    formData.append("email", values.email);
    formData.append("phone", values.phone);
    formData.append("message", values.message);

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const result = await response.json();

    if (result.success) {
      alert("Message sent successfully!");
      form.reset(); // clear form fields
    } else {
      alert(result.message || "Something went wrong.");
    }
  } catch (error) {
    alert("Network error. Please try again.");
  }
};

    return (
        <motion.section
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, amount: 0.8}}
            variants={fadeUp}
            className="mt-30 scroll-mt-10"
            id="contact"
        >
            <SectionHeader 
                title={`Let's make something awesome together!`} 
                subtitle="Contact"
            />
            <Form {...form}>
                <form 
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="w-full mx-auto space-y-4 mt-10"
                >
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <FormField 
                            control={form.control}
                            name="name"
                            render={({field}) => (
                                <FormItem className="w-full">
                                    <FormControl>
                                        <Input
                                            placeholder="Your Name"
                                            className="border-0"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField 
                            control={form.control}
                            name="subject"
                            render={({field}) => (
                                <FormItem className="w-full">
                                    <FormControl>
                                        <Input
                                            placeholder="Subject"
                                            className="border-0"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField 
                            control={form.control}
                            name="email"
                            render={({field}) => (
                                <FormItem className="w-full">
                                    <FormControl>
                                        <Input
                                            type="email"
                                            placeholder="youremail@example.com"
                                            className="border-0"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField 
                            control={form.control}
                            name="phone"
                            render={({field}) => (
                                <FormItem className="w-full">
                                    <FormControl>
                                        <Input
                                            type="tel"
                                            placeholder="+1234567890"
                                            className="border-0"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    <FormField 
                        control={form.control}
                        name="message"
                        render={({field}) => (
                            <FormItem className="w-full">
                                <FormControl>
                                    <Textarea 
                                        placeholder="Write your message here"
                                        className="h-36 border-0"
                                        {...field}
                                    /> 
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit" size='lg'>Send Message</Button>
                </form>
            </Form>
        </motion.section>
    )
}