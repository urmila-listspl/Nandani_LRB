package controller;

import java.io.IOException;
import java.io.PrintStream;
import java.io.PrintWriter;
import java.io.StringWriter;
import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.FilterConfig;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.RequestDispatcher;


public class ManPaperGenFilter implements Filter
{
	private FilterConfig filterConfig = null;
	private static final boolean debug = true;

    public ManPaperGenFilter()
    {
    }

    public void init(FilterConfig filterConfig)
	{
		this.filterConfig = filterConfig;
		if (filterConfig != null)
		{
			if (debug)
			{
				//log("ManPaperGenFilter:Initializing filter");
			}
		}
    }

    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)throws IOException, ServletException
    {
		try
		{
			System.out.println("*****\t\tEntered into Filter\t\t*****");

			chain.doFilter(request, response);

			System.out.println("*****\t\tExit from Filter\t\t*****");

        } catch (Throwable t) {
            System.out.println("Error in ManPaperGenFilter");
            t.printStackTrace();
        }

    }
    public void destroy() {
    }
}
